export type AppRole =
  | "partner"
  | "processing_manager"
  | "finance_manager"
  | "admin"
  | "super_admin";

export type AccountStatus = "active" | "suspended" | "restricted";

export type ProjectStatus =
  | "pending_review"
  | "under_review"
  | "approved"
  | "in_progress"
  | "completed"
  | "declined"
  | "cancelled";

export type CommissionStatus =
  | "pending"
  | "approved"
  | "available"
  | "paid"
  | "cancelled";

export type CommissionType = "percentage" | "fixed";

export type WithdrawalStatus =
  | "pending"
  | "approved"
  | "processing"
  | "paid"
  | "rejected";

export interface PartnerProfile {
  id: string;
  partner_code: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string | null;
  referral_code: string | null;
  avatar_url: string | null;
  account_status: AccountStatus;
  can_submit_projects: boolean;
  can_request_withdrawals: boolean;
  custom_commission_type: CommissionType | null;
  custom_commission_value: number | null;
  payment_method_default: string | null;
  payment_details: Record<string, string>;
  accepted_terms_version_id: string | null;
  accepted_privacy_version_id: string | null;
  accepted_policies_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PartnerWallet {
  partner_id: string;
  currency: string;
  total_earned: number;
  pending_commission: number;
  available_balance: number;
  reserved_balance: number;
  total_withdrawn: number;
  updated_at: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  default_commission_type: CommissionType;
  default_commission_value: number | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface CommissionSettings {
  id: string;
  default_currency: string;
  global_commission_type: CommissionType;
  global_commission_value: number;
  min_withdrawal_amount: number;
  available_payment_methods: string[];
  withdrawal_processing_rules: string;
  require_admin_commission_approval: boolean;
  updated_by: string | null;
  updated_at: string;
}

export interface PartnerProject {
  id: string;
  project_code: string;
  partner_id: string;
  service_category_id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  client_country: string;
  title: string;
  description: string;
  estimated_value: number | null;
  approved_value: number | null;
  currency: string;
  additional_requirements: string | null;
  client_consent_confirmed: boolean;
  status: ProjectStatus;
  commission_type: CommissionType;
  commission_rate: number;
  expected_commission: number;
  approved_commission: number | null;
  commission_overridden: boolean;
  commission_status: CommissionStatus;
  admin_remarks: string | null;
  rejection_reason: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  service_categories?: { name: string; slug: string } | null;
  partner_profiles?: {
    full_name: string;
    email: string;
    partner_code: string;
    phone?: string;
  } | null;
}

export interface ProjectAttachment {
  id: string;
  project_id: string;
  uploaded_by: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  created_at: string;
}

export interface ProjectStatusHistory {
  id: string;
  project_id: string;
  from_status: string | null;
  to_status: string;
  changed_by: string | null;
  remarks: string | null;
  created_at: string;
}

export interface ProjectInternalNote {
  id: string;
  project_id: string;
  author_id: string;
  note: string;
  created_at: string;
}

export interface CommissionTransaction {
  id: string;
  partner_id: string;
  project_id: string | null;
  transaction_type:
    | "project_commission"
    | "manual_credit"
    | "manual_debit"
    | "commission_reversal";
  amount: number;
  currency: string;
  status: CommissionStatus;
  reason: string | null;
  created_by: string | null;
  approved_by: string | null;
  approved_at: string | null;
  created_at: string;
  projects?: { project_code: string; title: string } | null;
}

export interface WalletLedgerEntry {
  id: string;
  partner_id: string;
  entry_type:
    | "commission_available"
    | "manual_credit"
    | "manual_debit"
    | "withdrawal_reserve"
    | "withdrawal_release"
    | "withdrawal_paid";
  amount: number;
  balance_after: number;
  reference_type: string | null;
  reference_id: string | null;
  description: string;
  created_by: string | null;
  created_at: string;
}

export interface WithdrawalRequest {
  id: string;
  withdrawal_code: string;
  partner_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  account_holder_name: string;
  bank_name: string | null;
  iban_or_account: string | null;
  paypal_email: string | null;
  additional_details: string | null;
  status: WithdrawalStatus;
  admin_remarks: string | null;
  rejection_reason: string | null;
  payment_reference: string | null;
  requested_at: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  paid_by: string | null;
  paid_at: string | null;
  updated_at: string;
  partner_profiles?: {
    full_name: string;
    email: string;
    partner_code: string;
  } | null;
}

export interface PaymentRecord {
  id: string;
  withdrawal_id: string;
  partner_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_reference: string;
  recorded_by: string;
  paid_at: string;
  notes: string | null;
}

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  category: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  actor_role: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

export const ADMIN_ROLES: AppRole[] = [
  "super_admin",
  "admin",
  "processing_manager",
  "finance_manager",
];

export function isAdminRole(role: AppRole | null | undefined): boolean {
  return !!role && ADMIN_ROLES.includes(role);
}

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; colorClass: string }
> = {
  pending_review: {
    label: "Pending Review",
    colorClass: "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300",
  },
  under_review: {
    label: "Under Review",
    colorClass: "bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300",
  },
  approved: {
    label: "Approved",
    colorClass: "bg-indigo-500/15 text-indigo-700 border-indigo-500/30 dark:text-indigo-300",
  },
  in_progress: {
    label: "In Progress",
    colorClass: "bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-300",
  },
  completed: {
    label: "Completed",
    colorClass: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  },
  declined: {
    label: "Declined",
    colorClass: "bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300",
  },
  cancelled: {
    label: "Cancelled",
    colorClass: "bg-slate-500/15 text-slate-600 border-slate-500/30 dark:text-slate-300",
  },
};

export const WITHDRAWAL_STATUS_META: Record<
  WithdrawalStatus,
  { label: string; colorClass: string }
> = {
  pending: {
    label: "Pending",
    colorClass: "bg-amber-500/15 text-amber-700 border-amber-500/30",
  },
  approved: {
    label: "Approved",
    colorClass: "bg-indigo-500/15 text-indigo-700 border-indigo-500/30",
  },
  processing: {
    label: "Processing",
    colorClass: "bg-sky-500/15 text-sky-700 border-sky-500/30",
  },
  paid: {
    label: "Paid",
    colorClass: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  },
  rejected: {
    label: "Rejected",
    colorClass: "bg-rose-500/15 text-rose-700 border-rose-500/30",
  },
};

export const ACCOUNT_STATUS_META: Record<
  AccountStatus,
  { label: string; colorClass: string }
> = {
  active: {
    label: "Active",
    colorClass: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  },
  restricted: {
    label: "Restricted",
    colorClass: "bg-amber-500/15 text-amber-700 border-amber-500/30",
  },
  suspended: {
    label: "Suspended",
    colorClass: "bg-rose-500/15 text-rose-700 border-rose-500/30",
  },
};

export function formatCurrency(amount: number | null | undefined, currency = "GBP"): string {
  const value = Number(amount ?? 0);
  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `£${value.toFixed(2)}`;
  }
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  bank_transfer: "Bank Transfer (IBAN / Wire)",
  paypal: "PayPal",
  wise: "Wise",
  payoneer: "Payoneer",
  easypaisa_jazzcash: "Easypaisa / JazzCash",
};
