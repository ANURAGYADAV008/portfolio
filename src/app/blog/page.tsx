import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Blog — ${site.name}`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main
      id="top"
      aria-label="Blog"
      className="mx-auto w-full max-w-[704px] px-4 sm:px-8"
    />
  );
}
