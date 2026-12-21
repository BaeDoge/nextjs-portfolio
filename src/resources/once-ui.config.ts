import {
  DataStyleConfig,
  DisplayConfig,
  EffectsConfig,
  FontsConfig,
  MailchimpConfig,
  ProtectedRoutesConfig,
  RoutesConfig,
  SameAsConfig,
  SchemaConfig,
  SocialSharingConfig,
  StyleConfig,
} from "@/types";
import { home } from "./index";

const baseURL: string = "https://baeseungho.vercel.app";

const routes: RoutesConfig = {
  "/": true,
  "/about": true,
  "/work": true,
  "/blog": true,
  "/gallery": true,
  "/admin": true,
  
};

const display: DisplayConfig = {
  location: true,
  time: true,
  themeSwitcher: true,
};

// Enable password protection on selected routes
// Set password in the .env file, refer to .env.example
const protectedRoutes: ProtectedRoutesConfig = {
  "/admin": true,
};

// Use the local fonts stored in public/font so the main UI typography does
// not depend on downloading Google Fonts during the build.
//
// Wanted Sans is used for headings and labels. Pretendard is used for body
// copy and as the Korean fallback. Both are variable WOFF2 files.
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import { CONTACT_EMAIL } from "./contact";

const korean = localFont({
  src: "../../public/font/Pretendard/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-korean",
  weight: "45 920",
  display: "swap",
});

const heading = localFont({
  src: "../../public/font/WantedSans/webfonts/variable/complete/woff2/WantedSansVariable.woff2",
  variable: "--font-heading",
  weight: "400 1000",
  display: "swap",
  fallback: ["var(--font-korean)", "system-ui", "sans-serif"],
});

const body = localFont({
  src: "../../public/font/Pretendard/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-body",
  weight: "45 920",
  display: "swap",
});

const label = localFont({
  src: "../../public/font/WantedSans/webfonts/variable/complete/woff2/WantedSansVariable.woff2",
  variable: "--font-label",
  weight: "400 1000",
  display: "swap",
  fallback: ["var(--font-korean)", "system-ui", "sans-serif"],
});

const code = Geist_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
  fallback: ["var(--font-korean)", "monospace"],
});

const fonts: FontsConfig = {
  heading,
  body,
  label,
  code,
};

// Attach the Korean Pretendard fallback variable to the document in layout.tsx.
export { korean };

// default customization applied to the HTML in the main layout.tsx
const style: StyleConfig = {
  theme: "system", // dark | light | system
  neutral: "gray", // sand | gray | slate | mint | rose | dusk | custom
  brand: "cyan", // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan | custom
  accent: "red", // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan | custom
  solid: "contrast", // color | contrast
  solidStyle: "flat", // flat | plastic
  border: "playful", // rounded | playful | conservative | sharp
  surface: "translucent", // filled | translucent
  transition: "all", // all | micro | macro
  scaling: "100", // 90 | 95 | 100 | 105 | 110
};

const dataStyle: DataStyleConfig = {
  variant: "gradient", // flat | gradient | outline
  mode: "categorical", // categorical | divergent | sequential
  height: 24, // default chart height
  axis: {
    stroke: "var(--neutral-alpha-weak)",
  },
  tick: {
    fill: "var(--neutral-on-background-weak)",
    fontSize: 11,
    line: false,
  },
};

const effects: EffectsConfig = {
  mask: {
    cursor: false,
    x: 50,
    y: 0,
    radius: 100,
  },
  gradient: {
    display: false,
    opacity: 100,
    x: 50,
    y: 60,
    width: 100,
    height: 50,
    tilt: 0,
    colorStart: "accent-background-strong",
    colorEnd: "page-background",
  },
  dots: {
    display: true,
    opacity: 40,
    size: "2",
    color: "brand-background-strong",
  },
  grid: {
    display: false,
    opacity: 100,
    color: "neutral-alpha-medium",
    width: "0.25rem",
    height: "0.25rem",
  },
  lines: {
    display: true,
    opacity: 50,
    color: "neutral-alpha-weak",
    size: "16",
    thickness: 1,
    angle: 45,
  },
};

const mailchimp: MailchimpConfig = {
  action: "https://url/subscribe/post?parameters",
  effects: {
    mask: {
      cursor: true,
      x: 50,
      y: 0,
      radius: 100,
    },
    gradient: {
      display: true,
      opacity: 90,
      x: 50,
      y: 0,
      width: 50,
      height: 50,
      tilt: 0,
      colorStart: "accent-background-strong",
      colorEnd: "static-transparent",
    },
    dots: {
      display: true,
      opacity: 20,
      size: "2",
      color: "brand-on-background-weak",
    },
    grid: {
      display: false,
      opacity: 100,
      color: "neutral-alpha-medium",
      width: "0.25rem",
      height: "0.25rem",
    },
    lines: {
      display: false,
      opacity: 100,
      color: "neutral-alpha-medium",
      size: "16",
      thickness: 1,
      angle: 90,
    },
  },
};

// default schema data
const schema: SchemaConfig = {
  logo: "",
  type: "Person",
  name: "Seung Ho Bae",
  description: home.description,
  email: CONTACT_EMAIL,
};

// social links
const sameAs: SameAsConfig = {
  threads: "https://www.threads.com/@cloge",
  linkedin: "https://www.linkedin.com/in/seung-ho-bae-7392b7282/",
  discord: "https://discord.gg/fXsxyCzJ",
};

// social sharing configuration for blog posts
const socialSharing: SocialSharingConfig = {
  display: true,
  platforms: {
    x: true,
    linkedin: true,
    facebook: false,
    pinterest: false,
    whatsapp: false,
    reddit: false,
    telegram: false,
    email: true,
    copyLink: true,
  },
};

export {
  display,
  mailchimp,
  routes,
  protectedRoutes,
  baseURL,
  fonts,
  style,
  schema,
  sameAs,
  socialSharing,
  effects,
  dataStyle,
};
