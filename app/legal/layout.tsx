import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy, terms, cookies and data processing",
  description: "How ECADEL GROUP LIMITED handles personal data, the terms for using our website and services, our cookies, and our data processing agreement.",
  path: "/legal",
});

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
