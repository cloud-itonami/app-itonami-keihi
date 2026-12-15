import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-keihi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExpenseClaim = defineObject({
  apiName: "ExpenseClaim",
  displayName: "経費申請 (Expense Claim)",
  pluralDisplayName: "経費申請 (Expense Claim)s",
  description: "A reimbursement claim submitted by a worker, carrying receipt references and a proposed amount.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    submitterId: str(),
    proposedAmount: dbl(),
    claimDate: ts(),
    status: str(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceiptRecord = defineObject({
  apiName: "ReceiptRecord",
  displayName: "領収書 (Receipt Record)",
  pluralDisplayName: "領収書 (Receipt Record)s",
  description: "An electronic receipt attached to a claim, validated against the Electronic Books and Records Preservation Act.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    vendorName: str(),
    receiptDate: ts(),
    totalAmount: dbl(),
    isTaxInclusive: bool(),
    preservationStatus: str(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "裁定 (Governor Verdict)",
  pluralDisplayName: "裁定 (Governor Verdict)s",
  description: "The independent governor's decision on a claim — commit, approve, or hold — re-running applicable statutes.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    decision: str(),
    rationale: str(),
    verdictTimestamp: ts(),
    statutesCited: str(),
    isFinal: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "監査台帳 (Audit Ledger Entry)",
  pluralDisplayName: "監査台帳 (Audit Ledger Entry)s",
  description: "An append-only ledger record capturing every state transition in the claim lifecycle.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxStatuteProvision = defineObject({
  apiName: "TaxStatuteProvision",
  displayName: "税法条文 (Tax Statute Provision)",
  pluralDisplayName: "税法条文 (Tax Statute Provision)s",
  description: "A specific provision from Japanese tax law enforced by the governor, with provenance of retrieval.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    lawId: str(),
    provisionText: str(),
    retrievedVia: str(),
    retrievedAt: ts(),
    reviewMethod: str(),
    verdictId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiwakeHandoff = defineObject({
  apiName: "ShiwakeHandoff",
  displayName: "私話引継 (Shiwake Handoff Record)",
  pluralDisplayName: "私話引継 (Shiwake Handoff Record)s",
  description: "A record of a claim being handed off between actors in the keihi pipeline.",
  primaryKeyPropertyApiName: "handoffId",
  titlePropertyApiName: "handoffId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handoffId: str(),
    fromActor: str(),
    toActor: str(),
    handoffTimestamp: ts(),
    reason: str(),
    isRouted: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimHasReceipt = defineLink({
  apiName: "claimHasReceipt",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "receiptRecords",
      displayName: "receiptRecords",
      pluralDisplayName: "receiptRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceiptRecord,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimHasVerdict = defineLink({
  apiName: "claimHasVerdict",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkVerdictCitesProvision = defineLink({
  apiName: "verdictCitesProvision",
  one: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "citedProvisions",
      displayName: "citedProvisions",
      pluralDisplayName: "citedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxStatuteProvision,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verdictId",
});

export const linkClaimHasLedgerEntries = defineLink({
  apiName: "claimHasLedgerEntries",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimHasHandoff = defineLink({
  apiName: "claimHasHandoff",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "handoffRecords",
      displayName: "handoffRecords",
      pluralDisplayName: "handoffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiwakeHandoff,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const actionSubmitExpenseClaim = defineCreateObjectAction({
  objectType: objExpenseClaim,
  apiName: "submit-expense-claim",
  displayName: "経費申請提出 (Submit Expense Claim)",
  description: "Creates a new expense claim from a receipt, transitioning it to submitted state and recording the initial ledger entry.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    submitterId: reqStr(),
    proposedAmount: reqDbl(),
    claimDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAmendExpenseClaim = defineCreateObjectAction({
  objectType: objExpenseClaim,
  apiName: "amend-expense-claim",
  displayName: "経費修正 (Amend Expense Claim)",
  description: "Amends an existing submitted claim, updating the proposed amount and appending an amendment ledger entry.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    submitterId: reqStr(),
    proposedAmount: reqDbl(),
    claimDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorAdjudicateClaim = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "governor-adjudicate-claim",
  displayName: "裁定実行 (Governor Adjudication)",
  description: "Runs the governor against a submitted claim, re-evaluating all cited statutes and producing a commit, approve, or HOLD verdict.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    verdictTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisburseApprovedClaim = defineCreateObjectAction({
  objectType: objExpenseClaim,
  apiName: "disburse-approved-claim",
  displayName: "支出実行 (Disburse Approved Claim)",
  description: "Executes payment for a claim that has received a final approve verdict from the governor.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    submitterId: reqStr(),
    proposedAmount: reqDbl(),
    claimDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectExpenseClaim = defineCreateObjectAction({
  objectType: objExpenseClaim,
  apiName: "reject-expense-claim",
  displayName: "却下 (Reject Expense Claim)",
  description: "Rejects a claim at submission or during review, recording the rejection in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    submitterId: reqStr(),
    proposedAmount: reqDbl(),
    claimDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
