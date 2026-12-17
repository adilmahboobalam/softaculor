import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import {
  formatCurrency,
  isAdminRole,
  PROJECT_STATUS_META,
  WITHDRAWAL_STATUS_META,
} from "@/lib/partner-types";

describe("Partner & Admin Portal Routing", () => {
  const routesToVerify = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/partner",
    "/partner/submit-project",
    "/partner/projects",
    "/partner/earnings",
    "/partner/withdrawals",
    "/partner/profile",
    "/partner/notifications",
    "/admin",
    "/admin/partners",
    "/admin/projects",
    "/admin/withdrawals",
    "/admin/settings",
    "/admin/categories",
    "/admin/roles",
    "/admin/audit-logs",
  ];

  it.each(routesToVerify)("matches route %s without falling back to root", (path) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Partner Portal Helpers & RBAC", () => {
  it("correctly identifies admin roles vs partner", () => {
    expect(isAdminRole("partner")).toBe(false);
    expect(isAdminRole(null)).toBe(false);
    expect(isAdminRole("super_admin")).toBe(true);
    expect(isAdminRole("admin")).toBe(true);
    expect(isAdminRole("processing_manager")).toBe(true);
    expect(isAdminRole("finance_manager")).toBe(true);
  });

  it("formats GBP currency consistently", () => {
    expect(formatCurrency(50, "GBP")).toBe("£50.00");
    expect(formatCurrency(1250.5, "GBP")).toBe("£1,250.50");
  });

  it("defines all required project and withdrawal statuses", () => {
    expect(Object.keys(PROJECT_STATUS_META)).toEqual([
      "pending_review",
      "under_review",
      "approved",
      "in_progress",
      "completed",
      "declined",
      "cancelled",
    ]);
    expect(Object.keys(WITHDRAWAL_STATUS_META)).toEqual([
      "pending",
      "approved",
      "processing",
      "paid",
      "rejected",
    ]);
  });
});
