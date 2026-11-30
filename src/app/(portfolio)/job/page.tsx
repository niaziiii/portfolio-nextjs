import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import JobSearch from "./JobSearch";

export const metadata: Metadata = {
  title: "Job Search",
  description: "Search LinkedIn hiring posts and remote roles on LinkedIn and Indeed.",
  robots: { index: false, follow: true },
};

export default function JobPage() {
  return (
    <Container className="pt-14 sm:pt-20">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Job search</h1>
      <p className="mt-4 max-w-xl text-base text-muted text-pretty sm:text-lg">
        Find hiring posts on LinkedIn and remote roles on LinkedIn or Indeed.
        Searches open in a new tab and stay highlighted for six hours.
      </p>
      <JobSearch />
    </Container>
  );
}
