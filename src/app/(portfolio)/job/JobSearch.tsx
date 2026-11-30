"use client";

import { useState, type ReactNode } from "react";
import { LuArrowUpRight, LuBriefcase, LuCheck, LuClock3, LuMessageSquareText } from "react-icons/lu";
import {
  contractTitles,
  hiringPosts,
  hiringPostUrl,
  jobTitles,
  remoteJobUrl,
  searchWindowLabel,
  searchWindows,
  type JobBoard,
  type SearchWindow,
} from "./search-links";
import { useRecentSearches } from "./useRecentSearches";

const boards = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "indeed", label: "Indeed" },
] as const;

function FilterOption({
  name,
  value,
  selected,
  onSelect,
  children,
}: {
  name: string;
  value: string;
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <label className="relative cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span className="inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium text-muted transition hover:text-ink peer-checked:bg-ink peer-checked:text-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
        {children}
      </span>
    </label>
  );
}

function SearchLink({
  href,
  label,
  opened,
  onOpen,
}: {
  href: string;
  label: string;
  opened: boolean;
  onOpen: (href: string) => void;
}) {
  return (
    <li className="max-w-full">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onOpen(href)}
        onAuxClick={(event) => {
          if (event.button === 1) onOpen(href);
        }}
        className={`group inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 py-2 text-sm leading-tight font-medium text-ink transition ${
          opened
            ? "border-accent/45 bg-accent-soft hover:bg-accent/15"
            : "border-line bg-surface hover:border-accent/45 hover:bg-surface-2"
        }`}
      >
        {label}
        {opened ? (
          <>
            <LuCheck aria-hidden className="size-3.5 shrink-0 text-accent" />
            <span className="sr-only"> (opened recently)</span>
          </>
        ) : (
          <LuArrowUpRight aria-hidden className="size-3.5 shrink-0 text-muted group-hover:text-accent" />
        )}
      </a>
    </li>
  );
}

const listClass = "flex flex-wrap gap-2";

export default function JobSearch() {
  const [board, setBoard] = useState<JobBoard>("linkedin");
  const [window, setWindow] = useState<SearchWindow>("day");
  const { opened, recordOpened } = useRecentSearches();

  function renderSearchLink(label: string, href: string) {
    return <SearchLink key={href} href={href} label={label} opened={opened.has(href)} onOpen={recordOpened} />;
  }

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm sm:mt-10">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line bg-surface-2/60 p-4 sm:px-6">
        <fieldset className="min-w-0">
          <legend className="sr-only">Job board</legend>
          <div className="flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1">
            {boards.map(({ value, label }) => (
              <FilterOption
                key={value}
                name="job-board"
                value={value}
                selected={board === value}
                onSelect={() => setBoard(value)}
              >
                {label}
              </FilterOption>
            ))}
          </div>
        </fieldset>
        <div className="flex max-w-full items-center gap-2">
          <LuClock3 className="hidden size-4 shrink-0 text-muted sm:block" aria-hidden />
          <fieldset className="min-w-0">
            <legend className="sr-only">Date posted</legend>
            <div className="flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1">
              {searchWindows.map((value) => (
                <FilterOption
                  key={value}
                  name="date-posted"
                  value={value}
                  selected={window === value}
                  onSelect={() => setWindow(value)}
                >
                  {searchWindowLabel(value)}
                </FilterOption>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="divide-y divide-line">
        {board === "linkedin" && (
          <section aria-labelledby="hiring-posts" className="p-4 sm:p-6">
            <h2 id="hiring-posts" className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <LuMessageSquareText className="size-5 text-accent" aria-hidden />
              Hiring posts
            </h2>
            <ul className={listClass}>
              {hiringPosts.map(({ label, keywords }) => renderSearchLink(label, hiringPostUrl(keywords, window)))}
            </ul>
          </section>
        )}

        <section aria-labelledby="remote-jobs" className="p-4 sm:p-6">
          <h2 id="remote-jobs" className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <LuBriefcase className="size-5 text-accent" aria-hidden />
            Remote jobs
          </h2>
          <ul className={listClass}>
            {jobTitles.map((title) => renderSearchLink(title, remoteJobUrl(title, board, window)))}
          </ul>
          <h3 className="mt-5 mb-2 text-sm font-semibold text-muted">Contract roles</h3>
          <ul className={listClass}>
            {contractTitles.map((title) => renderSearchLink(title, remoteJobUrl(title, board, window, true)))}
          </ul>
        </section>
      </div>
    </div>
  );
}
