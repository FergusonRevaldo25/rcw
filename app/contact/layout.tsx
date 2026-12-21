import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Custom Website Quote for Your Business",
  description:
    "Tell RCW about your business and website needs. Get a clear response about project cost, scope, and timeline.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
