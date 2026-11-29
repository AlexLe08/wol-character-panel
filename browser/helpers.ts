import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";

// A slot's face: the link (or focusable group, for tooltip-only slots)
// named by the slot's label.
export function slot(page: Page, label: string): Locator {
  return page.locator(".cs .cs-slot__face").filter({ has: page.getByText(label, { exact: true }) });
}

// The tooltip a slot's face is described by (aria-describedby).
export async function tooltipOf(face: Locator): Promise<Locator> {
  const id = await face.getAttribute("aria-describedby");
  expect(id, "the slot names its tooltip").toBeTruthy();
  return face.page().locator(`[id="${id}"]`);
}

// Presses Tab until `target` has focus, as a keyboard user gets there (so
// :focus-visible applies, which a programmatic focus() may not promise).
export async function tabTo(page: Page, target: Locator, maxPresses = 40): Promise<void> {
  for (let i = 0; i < maxPresses; i++) {
    await page.keyboard.press("Tab");
    if (await target.evaluate((el) => el === document.activeElement)) return;
  }
  throw new Error(`Tab never reached ${target}`);
}

// Moves the pointer to the page's top-left corner, away from the panel.
export async function pointerAway(page: Page): Promise<void> {
  await page.mouse.move(0, 0);
}

// A laid-out element's box: the first match of `selector`.
export async function box(page: Page, selector: string) {
  const found = await page.locator(selector).first().boundingBox();
  expect(found, `${selector} is laid out`).not.toBeNull();
  return found!;
}

// axe-core's tags for WCAG 2.2 A and AA.
export const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// axe-core's WCAG 2.2 A and AA findings in the panel only (not the
// playground's controls): rule id, help text and the offending elements,
// for a readable failure.
export async function violations(page: Page) {
  const found = (await new AxeBuilder({ page }).include(".cs").withTags(WCAG).analyze()).violations;
  return found.map((v) => ({ rule: v.id, help: v.help, nodes: v.nodes.map((n) => n.target) }));
}

// Presses Tab from the top of the page through the panel and out, expecting
// every element in it that takes focus to show an outline at least 2px
// wide, and expecting Tab to leave (`where` names the panel in that
// failure). `maxPresses` only stops a runaway. The job menu is opened from
// the keyboard at its toggle, since focus landing outside the menu closes
// it; `focusable` (a selector inside .cs) is counted with the menu open, so
// its links count too. Returns the elements reached, in order, and that
// count.
export async function walkFocusRings(page: Page, focusable: string, maxPresses: number, where: string) {
  const list = page.locator(".cs__jobs-list");
  await list.evaluate((element: HTMLElement) => element.showPopover());
  const count = await page.locator(".cs").locator(focusable).count();
  await list.evaluate((element: HTMLElement) => element.hidePopover());
  const seen: string[] = [];
  let entered = false;
  let left = false;
  for (let i = 0; i < maxPresses && !left; i++) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el?.closest(".cs")) return null;
      const style = getComputedStyle(el);
      return {
        name: `${el.tagName.toLowerCase()} "${el.textContent?.trim().slice(0, 30)}"`,
        outline: style.outlineStyle,
        width: parseFloat(style.outlineWidth),
        toggle: el.classList.contains("cs__jobs-toggle"),
      };
    });
    if (!focused) {
      left = entered;
      continue;
    }
    entered = true;
    seen.push(focused.name);
    expect(focused.outline, `${focused.name} has an outline`).not.toBe("none");
    expect(focused.width, `${focused.name} outline width`).toBeGreaterThanOrEqual(2);
    if (focused.toggle) {
      await page.keyboard.press("Enter");
      await expect(list).toBeVisible();
    }
  }
  expect(left, `Tab left the ${where}`).toBe(true);
  return { seen, focusable: count };
}
