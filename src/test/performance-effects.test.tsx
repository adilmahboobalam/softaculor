import { render, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProximityReveal } from "@/components/site/ProximityReveal";
import { useReveal } from "@/components/site/useReveal";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Performance effects", () => {
  it("coalesces pointer movement into one frame and cancels pending work on unmount", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query === "(pointer: fine)",
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const request = vi.fn(() => 42);
    const cancel = vi.fn();
    vi.stubGlobal("requestAnimationFrame", request);
    vi.stubGlobal("cancelAnimationFrame", cancel);
    const view = render(<ProximityReveal />);
    fireEvent.pointerMove(window, { clientX: 100, clientY: 100 });
    fireEvent.pointerMove(window, { clientX: 200, clientY: 200 });
    expect(request).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(cancel).toHaveBeenCalledWith(42);
  });

  it("reveals tall sections on intersection and removes hidden styles on cleanup", () => {
    const observe = vi.fn();
    const disconnect = vi.fn();
    let notify: IntersectionObserverCallback;
    const observer = { observe, disconnect, unobserve: vi.fn() };
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit) {
          notify = callback;
          expect(options.threshold).toBe(0);
          return observer;
        }
      },
    );
    function Page() {
      useReveal("/test");
      return (
        <main>
          <section>
            <div>
              <article>Tall content</article>
            </div>
          </section>
        </main>
      );
    }
    const view = render(<Page />);
    const article = view.getByText("Tall content");
    expect(observe).toHaveBeenCalledWith(article);
    notify!(
      [{ target: article, isIntersecting: true } as unknown as IntersectionObserverEntry],
      observer as unknown as IntersectionObserver,
    );
    expect(article).toHaveClass("is-visible");
    view.unmount();
    expect(disconnect).toHaveBeenCalledOnce();
    expect(article).not.toHaveClass("reveal");
  });
});
