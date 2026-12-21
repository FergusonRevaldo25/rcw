import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plan Your Website Colours, Style, and Domain",
  description:
    "Choose colours, image preferences, background style, and a domain idea to help RCW plan your custom business website.",
  alternates: { canonical: "/customize" },
};

export default function CustomizeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
