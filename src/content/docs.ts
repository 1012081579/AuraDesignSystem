export type NavItem = {
  label: string;
  href: string;
  status?: string;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export type ColorStop = {
  step: string;
  hex: string;
};

export type ColorScale = {
  name: string;
  description: string;
  stops: ColorStop[];
};

export type SemanticToken = {
  token: string;
  value: string;
  role: string;
};

export type TypeToken = {
  name: string;
  size: string;
  lineHeight: string;
  weight: string;
  usage: string;
};

export const navGroups: NavGroup[] = [
  {
    title: "Foundations",
    items: [
      { label: "Introduction", href: "/" },
      { label: "Colors", href: "/colors" },
      { label: "Typography", href: "/typography" },
      { label: "Usage Manual", href: "/usage" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Button", href: "/components/button", status: "Next" },
      { label: "Switch", href: "/components/switch", status: "New" },
      {
        label: "Clearable Input",
        href: "/components/clearable-input",
        status: "New",
      },
      { label: "Popup", href: "/components/popup", status: "New" },
      { label: "Toast", href: "/components/toast", status: "New" },
    ],
  },
];

export const colorScales: ColorScale[] = [
  {
    name: "Neutral",
    description: "Core surfaces, borders, and text hierarchy.",
    stops: [
      { step: "1", hex: "#111111" },
      { step: "2", hex: "#2c2c2c" },
      { step: "3", hex: "#4a4a4a" },
      { step: "4", hex: "#686868" },
      { step: "5", hex: "#8a8a8a" },
      { step: "6", hex: "#adadad" },
      { step: "7", hex: "#c8c8c8" },
      { step: "8", hex: "#dddddd" },
      { step: "9", hex: "#e8e8e8" },
      { step: "10", hex: "#f7f7f7" },
    ],
  },
  {
    name: "Aura",
    description: "Primary action color for links, focus, and elevated states.",
    stops: [
      { step: "1", hex: "#071243" },
      { step: "2", hex: "#101f78" },
      { step: "3", hex: "#1d32ad" },
      { step: "4", hex: "#2743da" },
      { step: "5", hex: "#3653f8" },
      { step: "6", hex: "#5f76ff" },
      { step: "7", hex: "#8798ff" },
      { step: "8", hex: "#b5c0ff" },
      { step: "9", hex: "#d8ddff" },
      { step: "10", hex: "#f0f3ff" },
    ],
  },
  {
    name: "Signal",
    description: "Functional states that keep feedback distinct from brand.",
    stops: [
      { step: "info", hex: "#3653f8" },
      { step: "success", hex: "#178a52" },
      { step: "warning", hex: "#bd7c00" },
      { step: "danger", hex: "#dc203f" },
      { step: "focus", hex: "#3653f8" },
    ],
  },
];

export const semanticTokens: SemanticToken[] = [
  { token: "--aura-bg", value: "#e8e8e8", role: "Application background" },
  { token: "--aura-bg-subtle", value: "#dddddd", role: "Secondary background" },
  { token: "--aura-surface", value: "#f4f4f4", role: "Default component surface" },
  { token: "--aura-surface-hover", value: "#ffffff", role: "Hover surface" },
  { token: "--aura-border", value: "#c8c8c8", role: "Default border" },
  { token: "--aura-border-strong", value: "#aeb0b7", role: "Emphasized border" },
  { token: "--aura-fg", value: "#111111", role: "Primary text and icons" },
  { token: "--aura-muted", value: "#575757", role: "Secondary text" },
  { token: "--aura-accent", value: "#3653f8", role: "Primary action" },
  { token: "--aura-focus", value: "#3653f8", role: "Focus ring" },
];

export const typeTokens: TypeToken[] = [
  {
    name: "display-56",
    size: "56px",
    lineHeight: "64px",
    weight: "400",
    usage: "System landing and high-level overview pages.",
  },
  {
    name: "heading-40",
    size: "40px",
    lineHeight: "48px",
    weight: "400",
    usage: "Top-level documentation page titles.",
  },
  {
    name: "heading-32",
    size: "32px",
    lineHeight: "40px",
    weight: "400",
    usage: "Major sections inside long-form pages.",
  },
  {
    name: "heading-24",
    size: "24px",
    lineHeight: "32px",
    weight: "400",
    usage: "Component names and compact page headings.",
  },
  {
    name: "label-16",
    size: "16px",
    lineHeight: "24px",
    weight: "560",
    usage: "Navigation, form labels, and prominent controls.",
  },
  {
    name: "label-14",
    size: "14px",
    lineHeight: "20px",
    weight: "560",
    usage: "Dense UI labels and table headings.",
  },
  {
    name: "copy-16",
    size: "16px",
    lineHeight: "28px",
    weight: "400",
    usage: "Primary documentation prose.",
  },
  {
    name: "copy-14",
    size: "14px",
    lineHeight: "24px",
    weight: "400",
    usage: "Supporting prose and compact notes.",
  },
  {
    name: "code-13",
    size: "13px",
    lineHeight: "20px",
    weight: "500",
    usage: "Tokens, commands, snippets, and API names.",
  },
];

export const colorTokenCode = `@import "tailwindcss";

:root {
  --aura-bg: #e8e8e8;
  --aura-bg-subtle: #dddddd;
  --aura-surface: #f4f4f4;
  --aura-surface-hover: #ffffff;
  --aura-border: #c8c8c8;
  --aura-border-strong: #aeb0b7;
  --aura-fg: #111111;
  --aura-muted: #575757;
  --aura-accent: #3653f8;
  --aura-accent-contrast: #ffffff;
  --aura-focus: #3653f8;
}

@theme inline {
  --color-aura-bg: var(--aura-bg);
  --color-aura-surface: var(--aura-surface);
  --color-aura-border: var(--aura-border);
  --color-aura-fg: var(--aura-fg);
  --color-aura-muted: var(--aura-muted);
  --color-aura-accent: var(--aura-accent);
}`;

export const typeTokenCode = `@theme inline {
  --text-aura-display-56: 3.5rem;
  --text-aura-display-56--line-height: 4rem;
  --text-aura-display-56--font-weight: 400;

  --text-aura-heading-40: 2.5rem;
  --text-aura-heading-40--line-height: 3rem;
  --text-aura-heading-40--font-weight: 400;

  --text-aura-copy-16: 1rem;
  --text-aura-copy-16--line-height: 1.75rem;
  --text-aura-copy-16--font-weight: 400;
}`;

export const usageCode = `export function ProjectHeader() {
  return (
    <header className="border-b border-aura-border bg-aura-surface px-6 py-5">
      <p className="text-aura-code-13 font-mono text-aura-muted">
        app/design-system
      </p>
      <h1 className="mt-2 text-aura-heading-40 text-aura-fg">
        Build consistent product screens.
      </h1>
      <p className="mt-3 max-w-2xl text-aura-copy-16 text-aura-muted">
        Use semantic tokens first. Reach for primitive scales only when a new
        semantic role is being designed.
      </p>
    </header>
  );
}`;
