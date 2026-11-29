import { describe, expect, it, vi } from "vitest";
import { escapeHidesTip, faceUnder, listenForKeyDown, tapThrough } from "./SlotHover.tsx";

// What the tooltips' client code decides, with stand-ins for the elements
// and events (Node has no DOM). The browser tests run it for real
// (browser/tooltips.spec.ts: "on a touch screen", and Escape).

type Fake = HTMLElement & { parentElement: Fake | null; focus: ReturnType<typeof vi.fn> };

// A stand-in element: `classes`, `focusable` (tabindex="0") and `group`
// (role="group") are all `closest`, `matches` and `classList` look at.
function el(parent: Fake | null, { classes = [] as string[], focusable = false, group = false } = {}): Fake {
  const matches = (at: Fake, selector: string) => {
    const own = at as unknown as { classes: string[]; focusable: boolean; group: boolean };
    if (selector === '[tabindex="0"]') return own.focusable;
    if (selector === '[role="group"]') return own.group;
    if (selector.startsWith(".")) return own.classes.includes(selector.slice(1));
    throw new Error(`unexpected selector ${selector}`);
  };
  const node = {
    parentElement: parent,
    classes,
    focusable,
    group,
    focus: vi.fn(),
    matches: (selector: string) => matches(node, selector),
    classList: { contains: (name: string) => classes.includes(name) },
    contains(other: Fake | null): boolean {
      for (let at = other; at; at = at.parentElement) if (at === node) return true;
      return false;
    },
    closest(selector: string): Fake | null {
      for (let at: Fake | null = node; at; at = at.parentElement) if (matches(at, selector)) return at;
      return null;
    },
  } as unknown as Fake;
  return node;
}

// A list of slots: the open one's tooltip, a slot beside it, a link, and
// a linked slot whose host link renderer gave its link a tabindex.
function slots() {
  const list = el(null);
  const openHover = el(list, { classes: ["cs-slot__hover"] });
  const openFace = el(openHover, { focusable: true, group: true });
  const tip = el(openHover, { classes: ["cs-tip"] });
  const tipText = el(tip);
  const nextHover = el(list, { classes: ["cs-slot__hover"] });
  const nextFace = el(nextHover, { focusable: true, group: true });
  const nextLabel = el(nextFace);
  const link = el(list, { focusable: true });
  const linkedHover = el(list, { classes: ["cs-slot__hover"] });
  const tabbedLink = el(linkedHover, { focusable: true });
  return { list, openHover, openFace, tip, tipText, nextHover, nextFace, nextLabel, link, linkedHover, tabbedLink };
}

describe("faceUnder", () => {
  it("gives the tooltip-only face under the tooltip, past the tooltip's own content", () => {
    const { tip, tipText, nextFace, nextLabel, nextHover, list } = slots();
    expect(faceUnder(tip, [tipText, tip, nextLabel, nextFace, nextHover, list])).toBe(nextFace);
  });

  it("skips the elements around the tooltip", () => {
    const { tip, openHover, list, nextFace } = slots();
    expect(faceUnder(tip, [tip, openHover, nextFace, list])).toBe(nextFace);
  });

  it("gives null for a link under the tooltip, so it isn't followed", () => {
    // A link isn't the child of a .cs-slot__hover.
    const { tip, link, list } = slots();
    expect(faceUnder(tip, [tip, link, list])).toBeNull();
  });

  it("gives null for a linked slot's link, even with a tabindex from the host", () => {
    const { tip, tabbedLink, linkedHover, list } = slots();
    expect(faceUnder(tip, [tip, tabbedLink, linkedHover, list])).toBeNull();
  });

  it("gives null when nothing focusable is under the tooltip", () => {
    const { tip, list } = slots();
    expect(faceUnder(tip, [tip, list])).toBeNull();
    expect(faceUnder(tip, [tip])).toBeNull();
  });
});

describe("tapThrough", () => {
  // A tap on the open tooltip's text, over the slot beside it.
  function tap({ pointerType = "touch" as "mouse" | "pen" | "touch", hoverNone = true, target = "tipText", wrapper = "openHover" } = {}) {
    const s = slots();
    const elementsFromPoint = vi.fn(() => [s.tipText, s.tip, s.nextLabel, s.nextFace, s.nextHover, s.list]);
    const view = { matchMedia: () => ({ matches: hoverNone }), document: { elementsFromPoint } };
    const event = { pointerType, target: s[target as keyof typeof s], currentTarget: s[wrapper as keyof typeof s], clientX: 10, clientY: 20 };
    tapThrough(event, view);
    return { ...s, elementsFromPoint };
  }

  it("focuses the tooltip-only slot under a touch tap on an open tooltip", () => {
    const { nextFace, elementsFromPoint } = tap();
    expect(elementsFromPoint).toHaveBeenCalledWith(10, 20);
    expect(nextFace.focus).toHaveBeenCalledOnce();
    // No scroll, so the tap's mousedown lands on this face.
    expect(nextFace.focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it("does nothing for a mouse or pen", () => {
    expect(tap({ pointerType: "mouse" }).nextFace.focus).not.toHaveBeenCalled();
    expect(tap({ pointerType: "pen" }).nextFace.focus).not.toHaveBeenCalled();
  });

  it("does nothing on a screen with hover, where tooltips don't open on focus", () => {
    expect(tap({ hoverNone: false }).nextFace.focus).not.toHaveBeenCalled();
  });

  it("does nothing for a tap that isn't on a tooltip", () => {
    const { nextFace, elementsFromPoint } = tap({ target: "openFace" });
    expect(elementsFromPoint).not.toHaveBeenCalled();
    expect(nextFace.focus).not.toHaveBeenCalled();
  });

  it("ignores a tooltip outside its own slot or row", () => {
    const { nextFace, elementsFromPoint } = tap({ wrapper: "nextHover" });
    expect(elementsFromPoint).not.toHaveBeenCalled();
    expect(nextFace.focus).not.toHaveBeenCalled();
  });
});

describe("escapeHidesTip", () => {
  // A keydown, and a SlotHover wrapper holding a tooltip (or none) whose
  // computed display is `display`.
  function press({ key = "Escape", defaultPrevented = false, tip = true, display = "block" } = {}) {
    const preventDefault = vi.fn();
    const tipElement = {} as Element;
    const hover = { querySelector: (selector: string) => (tip && selector === ".cs-tip" ? tipElement : null) };
    const getStyle = vi.fn(() => ({ display }));
    const hides = escapeHidesTip({ key, defaultPrevented, preventDefault }, hover, getStyle);
    return { hides, preventDefault, getStyle, tipElement };
  }

  it("hides a showing tooltip and cancels the Escape", () => {
    const { hides, preventDefault, getStyle, tipElement } = press();
    expect(hides).toBe(true);
    expect(getStyle).toHaveBeenCalledWith(tipElement);
    // Cancelled, so a detail window around the row stays open.
    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("leaves other keys alone", () => {
    const { hides, preventDefault } = press({ key: "Enter" });
    expect(hides).toBe(false);
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("leaves an Escape something else already took", () => {
    const { hides, preventDefault } = press({ defaultPrevented: true });
    expect(hides).toBe(false);
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("leaves the Escape when the tooltip isn't showing, so a popover can close on it", () => {
    const { hides, preventDefault } = press({ display: "none" });
    expect(hides).toBe(false);
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("leaves the Escape with no tooltip or no wrapper", () => {
    expect(press({ tip: false }).hides).toBe(false);
    const escape = { key: "Escape", defaultPrevented: false, preventDefault: vi.fn() };
    expect(escapeHidesTip(escape, null, () => ({ display: "block" }))).toBe(false);
    expect(escape.preventDefault).not.toHaveBeenCalled();
  });
});

describe("listenForKeyDown", () => {
  it("listens for keydown on the document until cleaned up", () => {
    const doc = { addEventListener: vi.fn(), removeEventListener: vi.fn() };
    const onKeyDown = vi.fn();
    const stop = listenForKeyDown(doc, onKeyDown);
    expect(doc.addEventListener).toHaveBeenCalledWith("keydown", onKeyDown);
    expect(doc.removeEventListener).not.toHaveBeenCalled();
    stop();
    expect(doc.removeEventListener).toHaveBeenCalledWith("keydown", onKeyDown);
  });
});
