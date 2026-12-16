<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-keihi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-keihi-v1`
- **Display Name**: Keihi Expense Reimbursement Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `keihiExpenseReimbursementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `keihiExpenseReimbursementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ExpenseClaim` (PK: `entityId`) — A reimbursement request submitted by a worker, carrying the proposed amount and its supporting receipts.
- `ReceiptRecord` (PK: `entityId`) — A single documentary receipt attached to a claim, used by the governor to verify that no figure exceeds what the documents support.
- `GovernorVerdict` (PK: `entityId`) — The independent governor's adjudication of a claim, produced by re-running the cited statutes rather than trusting the advisor's proposal.
- `AuditLedgerEntry` (PK: `entityId`) — An append-only record of a governance event, immutable once written, providing financial transparency.
- `TaxStatuteProvision` (PK: `entityId`) — A single provision of Japanese tax law, established by reading from source rather than cited from an unopened URL.
- `ShiwakeHandoff` (PK: `entityId`) — A governed handoff record transferring a claim between the advisor and the independent governor system.
