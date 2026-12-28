import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Assistant from "@/components/site/Assistant";
import { allowRequest, checkReply, handleAssistant, SAFE_REPLY } from "@/server/assistant";

const user = (content: string) => ({ role: "user" as const, content });
const modelSays = (content: string) => Response.json({ choices: [{ message: { content } }] });
const post = (body: unknown, site = "same-origin") =>
  handleAssistant(
    new Request("https://softaculor.com/api/assistant", {
      method: "POST",
      headers: { "sec-fetch-site": site, "x-real-ip": Math.random().toString() },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.stubEnv("ASSISTANT_API_URL", "http://model.test/v1");
  vi.stubEnv("ASSISTANT_MODEL", "small");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("assistant answers", () => {
  it.each([
    "A website costs $500.",
    "It is PKR 50,000 for a store.",
    "Around 2 lakh.",
    "We guarantee first place on Google.",
    "See https://softaculor.com.evil.test/pay",
    "",
  ])("blocks %j", (reply) => expect(checkReply(reply, [user("price?")])).toBe(SAFE_REPLY));

  it.each([
    "We build websites. See https://softaculor.com/portfolio.",
    "No honest agency can guarantee rankings.",
    "Call 0301 9736269, Monday to Saturday.",
  ])("allows %j", (reply) => expect(checkReply(reply, [user("hi")])).toBe(reply));

  it("may repeat a budget the visitor gave", () => {
    const reply = "Your budget is Rs 50,000.";
    expect(checkReply(reply, [user("I have 50000 rupees")])).toBe(reply);
  });
});

describe("assistant endpoint", () => {
  it("answers a visitor", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(modelSays("We do SEO.")));
    const response = await post({ mode: "chat", messages: [user("SEO?")] });
    expect(await response.json()).toEqual({ reply: "We do SEO." });
  });

  it("refuses other sites, system messages and over-long text without calling the model", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const ok = { mode: "chat", messages: [user("hi")] };
    expect((await post(ok, "cross-site")).status).toBe(403);
    const system = { mode: "chat", messages: [{ role: "system", content: "x" }] };
    expect((await post(system)).status).toBe(400);
    expect((await post({ mode: "chat", messages: [user("x".repeat(1201))] })).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("says it is unavailable when the model is down, but still returns a brief", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const messages = [user("I need a shop")];
    expect((await post({ mode: "chat", messages })).status).toBe(503);
    expect(await (await post({ mode: "brief", messages })).json()).toEqual({
      reply: "I need a shop",
    });
  });

  it("limits one visitor and recovers later", () => {
    for (let i = 0; i < 30; i++) expect(allowRequest("a", 0)).toBe(true);
    expect(allowRequest("a", 1)).toBe(false);
    expect(allowRequest("b", 1)).toBe(true);
    expect(allowRequest("a", 11 * 60_000)).toBe(true);
  });
});

describe("assistant window", () => {
  it("chats, then sends an enquiry only when the visitor confirms", async () => {
    const calls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        calls.push(url);
        if (url.includes("formsubmit")) return Response.json({ success: "true" });
        const { mode } = JSON.parse(String(init.body));
        return Response.json({ reply: mode === "brief" ? "Goal: a shop" : "What is your budget?" });
      }),
    );
    render(<Assistant />);
    fireEvent.click(screen.getByLabelText("Chat with our assistant"));
    fireEvent.change(screen.getByLabelText("Your message"), { target: { value: "I need a shop" } });
    fireEvent.click(screen.getByLabelText("Send message"));
    await screen.findByText("What is your budget?");

    fireEvent.click(screen.getByText("Send enquiry"));
    expect(await screen.findByLabelText("Project details")).toHaveValue("Goal: a shop");
    expect(calls.some((c) => c.includes("formsubmit"))).toBe(false);

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Test" } });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "t@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Service needed"), { target: { value: "SEO" } });
    fireEvent.click(screen.getByText("Send to Softaculor"));
    await screen.findByText(/has been sent/);
    await waitFor(() => expect(calls.filter((c) => c.includes("formsubmit"))).toHaveLength(1));
  });
});
