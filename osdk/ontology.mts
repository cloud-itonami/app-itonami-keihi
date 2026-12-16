import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExpenseClaim = defineObject({
  apiName: "ExpenseClaim",
  displayName: "Expense Claim",
  pluralDisplayName: "Expense Claims",
  description: "A reimbursement request submitted by a worker, carrying the proposed amount and its supporting receipts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimantName: str(),
    proposedAmount: dbl(),
    claimStatus: str(),
    submittedAt: ts(),
    disbursedAt: ts(),
    governorHold: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceiptRecord = defineObject({
  apiName: "ReceiptRecord",
  displayName: "Receipt Record",
  pluralDisplayName: "Receipt Records",
  description: "A single documentary receipt attached to a claim, used by the governor to verify that no figure exceeds what the documents support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    receiptAmount: dbl(),
    receiptDate: ts(),
    documentDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The independent governor's adjudication of a claim, produced by re-running the cited statutes rather than trusting the advisor's proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictOutcome: str(),
    adjudicatedAmount: dbl(),
    statuteCitations: str(),
    adjudicatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of a governance event, immutable once written, providing financial transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    immutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxStatuteProvision = defineObject({
  apiName: "TaxStatuteProvision",
  displayName: "Tax Statute Provision",
  pluralDisplayName: "Tax Statute Provisions",
  description: "A single provision of Japanese tax law, established by reading from source rather than cited from an unopened URL.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lawId: str(),
    provisionText: str(),
    reviewMethod: str(),
    retrievedVia: str(),
    retrievedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiwakeHandoff = defineObject({
  apiName: "ShiwakeHandoff",
  displayName: "Shiwake Handoff",
  pluralDisplayName: "Shiwake Handoffs",
  description: "A governed handoff record transferring a claim between the advisor and the independent governor system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffRoute: str(),
    handoffAt: ts(),
    handoffComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimHasReceipt = defineLink({
  apiName: "claimHasReceipt",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "claimRecord",
      displayName: "claimRecord",
      pluralDisplayName: "claimRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceiptRecord,
    metadata: {
      apiName: "receiptRecords",
      displayName: "receiptRecords",
      pluralDisplayName: "receiptRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimAdjudicatedBy = defineLink({
  apiName: "claimAdjudicatedBy",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "claimRecordViaClaimAdjudicatedBy",
      displayName: "claimRecordViaClaimAdjudicatedBy",
      pluralDisplayName: "claimRecordViaClaimAdjudicatedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "governorVerdicts",
      displayName: "governorVerdicts",
      pluralDisplayName: "governorVerdicts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictCitesProvision = defineLink({
  apiName: "verdictCitesProvision",
  one: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "verdictRecord",
      displayName: "verdictRecord",
      pluralDisplayName: "verdictRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxStatuteProvision,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimLedgerEntries = defineLink({
  apiName: "claimLedgerEntries",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "claimRecordViaClaimLedgerEntries",
      displayName: "claimRecordViaClaimLedgerEntries",
      pluralDisplayName: "claimRecordViaClaimLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimHandedOffVia = defineLink({
  apiName: "claimHandedOffVia",
  one: {
    object: objExpenseClaim,
    metadata: {
      apiName: "claimRecordViaClaimHandedOffVia",
      displayName: "claimRecordViaClaimHandedOffVia",
      pluralDisplayName: "claimRecordViaClaimHandedOffVia",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiwakeHandoff,
    metadata: {
      apiName: "handoffRecords",
      displayName: "handoffRecords",
      pluralDisplayName: "handoffRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "keihiExpenseReimbursementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "keihiExpenseReimbursementGovernedRecords",
      displayName: "keihiExpenseReimbursementGovernedRecords",
      pluralDisplayName: "keihiExpenseReimbursementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpenseClaim,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "keihiExpenseReimbursementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "keihiExpenseReimbursementDomainItems",
      displayName: "keihiExpenseReimbursementDomainItems",
      pluralDisplayName: "keihiExpenseReimbursementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpenseClaim,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitExpenseClaim = defineCreateObjectAction({
  objectType: objExpenseClaim,
  apiName: "submit-expense-claim",
  displayName: "Submit Expense Claim",
  description: "Creates a new expense claim from a worker's proposed amount and attached receipts, entering the advisor proposal path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimantName: reqStr(),
    proposedAmount: reqDbl(),
    claimStatus: reqStr(),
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
  displayName: "Amend Expense Claim",
  description: "Adjusts the proposed amount or receipts on a submitted claim before governor adjudication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimantName: reqStr(),
    proposedAmount: reqDbl(),
    claimStatus: reqStr(),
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
  displayName: "Reject Expense Claim",
  description: "Marks a claim as rejected when documentation is insufficient to support the proposed figure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimantName: reqStr(),
    proposedAmount: reqDbl(),
    claimStatus: reqStr(),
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
  displayName: "Governor Adjudicate Claim",
  description: "Re-runs the cited statutes independently and produces a COMMIT, APPROVE, or HOLD verdict for a claim.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictOutcome: reqStr(),
    adjudicatedAmount: reqDbl(),
    statuteCitations: reqStr(),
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
  displayName: "Disburse Approved Claim",
  description: "Pays out the governor-approved amount for a claim that has passed adjudication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimantName: reqStr(),
    proposedAmount: reqDbl(),
    claimStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
