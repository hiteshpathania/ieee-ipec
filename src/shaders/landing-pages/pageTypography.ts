export type PageInlineStyleOverride = {
  selector: string;
  styles: Readonly<Record<string, string>>;
};

export type LandingPageCustomization = {
  css: string;
  fontHref?: string;
  inlineStyles?: readonly PageInlineStyleOverride[];
};

const TYPOGRAPHY_STYLE_ID = "threeui-page-typography";
const TYPOGRAPHY_FONTS_ID = "threeui-page-typography-fonts";

/**
 * Appends font links and style overrides to a same-origin iframe head so the
 * packaged HTML document on disk stays untouched.
 */
export function applyPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
): void {
  const doc = frame?.contentDocument;
  if (!doc?.head) return;

  const existingLink = doc.getElementById(TYPOGRAPHY_FONTS_ID) as HTMLLinkElement | null;
  if (customization?.fontHref) {
    const link = existingLink ?? doc.createElement("link");
    link.id = TYPOGRAPHY_FONTS_ID;
    link.rel = "stylesheet";
    if (link.getAttribute("href") !== customization.fontHref) {
      link.href = customization.fontHref;
    }
    if (!existingLink) doc.head.append(link);
  } else {
    existingLink?.remove();
  }

  if (!customization?.css) {
    doc.getElementById(TYPOGRAPHY_STYLE_ID)?.remove();
    return;
  }

  const style = doc.getElementById(TYPOGRAPHY_STYLE_ID) ?? doc.createElement("style");
  style.id = TYPOGRAPHY_STYLE_ID;
  if (style.textContent !== customization.css) {
    style.textContent = customization.css;
  }
  doc.head.append(style);

  for (const override of customization.inlineStyles ?? []) {
    for (const element of doc.querySelectorAll<HTMLElement>(override.selector)) {
      for (const [prop, value] of Object.entries(override.styles)) {
        element.style.setProperty(prop, value);
      }
    }
  }
}

/**
 * Sends customization updates over postMessage for opaque srcDoc frames that
 * cannot expose contentDocument directly.
 */
export function postPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
): void {
  if (!frame?.contentWindow || !customization) return;
  frame.contentWindow.postMessage(
    {
      type: "threeui-page-customization",
      css: customization.css,
      fontHref: customization.fontHref,
    },
    "*",
  );
}
