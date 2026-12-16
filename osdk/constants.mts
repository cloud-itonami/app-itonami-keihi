export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keihi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keihi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keihiexpensereimbursement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeihi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keihi Expense Reimbursement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed expense-reimbursement ontology where an advisor may only propose and an independent governor may refuse, backed by an append-only audit ledger and statute-cited tax provisions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "keihiExpenseReimbursementToRepositoryAnchor",
    "fromObject": "ExpenseClaim",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "keihiExpenseReimbursementToCanonicalParent",
    "fromObject": "ExpenseClaim",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/keihi-expense-reimbursement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExpenseClaim": "entityId",
  "ReceiptRecord": "entityId",
  "GovernorVerdict": "entityId",
  "AuditLedgerEntry": "entityId",
  "TaxStatuteProvision": "entityId",
  "ShiwakeHandoff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "entityId"
  },
  "amend-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "entityId"
  },
  "reject-expense-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "entityId"
  },
  "governor-adjudicate-claim": {
    "objectType": "GovernorVerdict",
    "primaryKey": "entityId"
  },
  "disburse-approved-claim": {
    "objectType": "ExpenseClaim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
