import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, siteGraph } from "@/components/json-ld";
export const Route = createFileRoute("/")({
  component: PortalHome,
  head: () =>
    pageHead({
      title: "Romani Music — Under construction",
      description: "Romani Music is based in the Netherlands. This site is under construction.",
      path: "/",
      verbatim: true,
    }),
});

// Closed door: the portal stays under construction and links to neither the
// archive nor the booking agency until Daniel opens it.
function PortalHome() {
  return (
    <>
      <JsonLd data={siteGraph("/", undefined, { name: "Romani Music" })} />
      <section className="flex min-h-dvh flex-col items-center justify-center bg-white px-8 py-16 text-center">
        <h1 className="font-display text-6xl leading-none text-neutral-950 sm:text-8xl">
          Romani Music
        </h1>
        <hr className="mx-auto mt-6 w-full max-w-md border-0 border-t border-neutral-950" />
        <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-neutral-500">
          Under construction
        </p>
      </section>
      <SiteFooter portal />
    </>
  );
}
