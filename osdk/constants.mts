export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keihi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keihi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keihiexpensereimbursement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeihi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keihi Expense Reimbursement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed expense-reimbursement ontology where an advisor proposes claims and an independent governor approves or holds them against Japanese tax statutes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/keihi-expense-reimbursement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExpenseClaim": "claimId",
  "ReceiptRecord": "receiptId",
  "GovernorVerdict": "verdictId",
  "AuditLedgerEntry": "ledgerEntryId",
  "TaxStatuteProvision": "provisionId",
  "ShiwakeHandoff": "handoffId"
} as const;
export const ACTION_BINDINGS = {
  "submit-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "claimId"
  },
  "amend-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "claimId"
  },
  "governor-adjudicate-claim": {
    "objectType": "GovernorVerdict",
    "primaryKey": "verdictId"
  },
  "disburse-approved-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "claimId"
  },
  "reject-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "claimId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
