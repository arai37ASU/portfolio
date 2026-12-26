import type { Metadata } from "next";
import { withBase } from "@/lib/path";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <header className="page-head surface-burgundy">
      <div className="frame">
        <p className="tag data mb-5">404</p>
        <h1 className="title-xl">This page <i>isn&apos;t here</i></h1>
        <p className="mt-6"><a href={withBase("/")}>Back to the front page</a></p>
      </div>
    </header>
  );
}
