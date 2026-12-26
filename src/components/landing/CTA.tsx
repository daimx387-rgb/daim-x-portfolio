import Link from "next/link";
import Script from "next/script";

import { ArrowUpRight } from "lucide-react";

import { ctaConfig } from "@/config/CTA";
import { cn } from "@/lib/utils";

import Container from "../common/Container";

interface CallToActionProps {
  className?: string;
}

export default function CTA({ className }: CallToActionProps) {
  return (
    <>
      <Script id="cal-embed-loader" strategy="afterInteractive">
        {`(function (C, A, L) {
  if (C.Cal && C.Cal.__daimEmbedLoader) return;

  let p = function (a, ar) { a.q.push(ar); };
  let d = C.document;
  C.Cal = C.Cal || function () {
    let cal = C.Cal;
    let ar = arguments;
    if (!cal.loaded) {
      cal.ns = cal.ns || {};
      cal.q = cal.q || [];
      d.head.appendChild(d.createElement("script")).src = A;
      cal.loaded = true;
    }
    if (ar[0] === L) {
      const api = function () { p(api, arguments); };
      const namespace = ar[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api;
        p(cal.ns[namespace], ar);
        p(cal, ["initNamespace", namespace]);
      } else {
        p(cal, ar);
      }
      return;
    }
    p(cal, ar);
  };
  C.Cal.__daimEmbedLoader = true;
})(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", "daimxincal", { origin: "https://app.cal.com" });
Cal.ns.daimxincal("ui", {
  "cssVarsPerTheme": {
    "light": { "cal-brand": "#000000" },
    "dark": { "cal-brand": "#ffffff" }
  },
  "hideEventTypeDetails": false,
  "layout": "month_view"
});`}
      </Script>
      <Container
        className={cn(
          "my-20 rounded-md border border-dashed border-black/20 py-8 dark:border-white/10",
          className
        )}
      >
        <div className="mt-6 w-full px-6 pb-8 text-center sm:px-12">
          <h2 className="text-2xl font-bold">{ctaConfig.heading}</h2>
          <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-base md:text-lg">
            {ctaConfig.description}
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href={ctaConfig.href}
              data-cal-link="daim-x-zftvtn/daimxincal"
              data-cal-namespace="daimxincal"
              data-cal-config='{"layout":"month_view"}'
              className="group focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-md border border-dashed border-black/20 bg-black/5 px-3 py-2 text-sm font-bold text-black shadow-[0_0_5px_rgba(0,0,0,0.1)] transition-all outline-none focus-visible:ring-[3px] dark:border-white/30 dark:bg-white/15 dark:text-white dark:shadow-[0_0_5px_rgba(255,255,255,0.1)]"
            >
              {ctaConfig.linkText}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
