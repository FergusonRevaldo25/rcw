import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit a Project to the RCW Directory",
  description:
    "Submit your website or studio for review and possible inclusion in the RCW directory.",
  alternates: { canonical: "/directory/submit" },
  robots: { index: false, follow: true },
};

export default function DirectorySubmitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
