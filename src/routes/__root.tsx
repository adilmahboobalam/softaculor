import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, type ReactNode } from "react";

import appCss from "../styles.css?url";
import manropeLatin from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
import { isPortalPath, siteJsonLd } from "../lib/seo";
import { Header, Footer } from "../components/site/Layout";
import { ProximityReveal } from "../components/site/ProximityReveal";
import { useReveal } from "../components/site/useReveal";
import { useRouterState } from "@tanstack/react-router";

const PortalProviders = lazy(() => import("../components/portal/PortalProviders"));
// Off until a model service is set up; see "Website assistant" in the README.
const Assistant =
  import.meta.env["VITE_ASSISTANT_ENABLED"] === "true"
    ? lazy(() => import("../components/site/Assistant"))
    : null;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Softaculor — Digital Agency" },
      { name: "description", content: "Web development, SEO, graphic design and Meta ads." },
      { name: "theme-color", content: "#080e1e" },
      {
        name: "robots",
        content: isPortalPath(matches.at(-1)?.pathname ?? "/")
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large",
      },
      { property: "og:site_name", content: "Softaculor" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [siteJsonLd],
    links: [
      {
        rel: "preload",
        href: manropeLatin,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico?v=2", type: "image/x-icon", sizes: "48x48" },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useReveal(pathname);
  const isDashboardRoute = pathname.startsWith("/partner") || pathname.startsWith("/admin");

  const page = (
    <>
      {!isDashboardRoute && <Header />}
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      {!isDashboardRoute && <Footer />}
    </>
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ProximityReveal />
      {isPortalPath(pathname) ? (
        <Suspense fallback={null}>
          <PortalProviders>{page}</PortalProviders>
        </Suspense>
      ) : (
        page
      )}
      {Assistant && !isPortalPath(pathname) && (
        <Suspense fallback={null}>
          <Assistant />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
