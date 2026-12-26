"use client";

import { useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import Link from "next/link";

import { useTheme } from "next-themes";

import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/config/Meta";

import Container from "../common/Container";
import Presence from "../common/liveUpdate";
import SectionHeading from "../common/SectionHeading";

export default function Github() {
  const { resolvedTheme } = useTheme();
  const githubUsername = siteConfig.author.github;
  const githubProfileUrl = `https://github.com/${githubUsername}`;

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <Container id="github-activity" className="mt-20">
      <div className="flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
        <Link
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${githubUsername} on GitHub`}
          className="group rounded-md focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
        >
          <SectionHeading subHeading="GitHub" heading="Activity" />
          <span className="text-muted-foreground mt-1 block text-xs transition-colors group-hover:text-foreground">
            @{githubUsername} · View profile
          </span>
        </Link>
        <Presence />
      </div>
      <div className="flex justify-center px-4 text-xs">
        {mounted ? (
          <GitHubCalendar
            username={githubUsername}
            colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
            blockSize={10}
            blockMargin={3}
            fontSize={14}
            errorMessage="GitHub activity is currently unavailable."
            throwOnError={false}
          />
        ) : (
          <GithubGraphSkeleton />
        )}
      </div>
    </Container>
  );
}

function GithubGraphSkeleton() {
  return (
    <div className="flex justify-center px-4 text-xs">
      <div className="flex gap-1">
        {Array.from({ length: 53 }).map((_, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {Array.from({ length: 7 }).map((_, dayIndex) => (
              <Skeleton key={dayIndex} className="size-2.5 rounded-sm" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
