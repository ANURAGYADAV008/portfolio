import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Books — ${site.name}`,
  alternates: { canonical: "/books" },
};

export default function BooksPage() {
  return (
    <main
      id="top"
      aria-label="Books"
      className="mx-auto w-full max-w-[704px] px-4 sm:px-8"
    />
  );
}
