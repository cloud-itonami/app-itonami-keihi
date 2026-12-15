import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectExpenseClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimDate: {
      displayName: 'ClaimDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAmended: {
      displayName: 'IsAmended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedAmount: {
      displayName: 'ProposedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submitterId: {
      displayName: 'SubmitterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Rejects a claim at submission or during review, recording the rejection in the audit ledger.
   */
  export interface Params {
    readonly claimDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAmended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedAmount: ActionParam.PrimitiveType<'double'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submitterId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rejects a claim at submission or during review, recording the rejection in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectExpenseClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectExpenseClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rejects a claim at submission or during review, recording the rejection in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} claimDate
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAmended]
 * @param {ActionParam.PrimitiveType<"double">} proposedAmount
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} submitterId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectExpenseClaim extends ActionDefinition<rejectExpenseClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectExpenseClaim';
    description: 'Rejects a claim at submission or during review, recording the rejection in the audit ledger.';
    displayName: '却下 (Reject Expense Claim)';
    modifiedEntities: {
      ExpenseClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectExpenseClaim.ParamsDefinition;
    rid: 'ri.action.reject-expense-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-expense-claim';

    signatures: rejectExpenseClaim.Signatures;
  };
  apiName: 'rejectExpenseClaim';
  type: 'action';
  unsanitizedApiName: 'reject-expense-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectExpenseClaim: rejectExpenseClaim = {
  apiName: 'rejectExpenseClaim',
  type: 'action',
  unsanitizedApiName: 'reject-expense-claim',
  osdkMetadata: $osdkMetadata,
};
