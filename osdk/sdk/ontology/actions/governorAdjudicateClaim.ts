import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governorAdjudicateClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjudicatedAmount: {
      displayName: 'AdjudicatedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    adjudicatedAt: {
      displayName: 'AdjudicatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteCitations: {
      displayName: 'StatuteCitations';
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
    verdictOutcome: {
      displayName: 'VerdictOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-runs the cited statutes independently and produces a COMMIT, APPROVE, or HOLD verdict for a claim.
   */
  export interface Params {
    readonly adjudicatedAmount: ActionParam.PrimitiveType<'double'>;

    readonly adjudicatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteCitations: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictOutcome: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-runs the cited statutes independently and produces a COMMIT, APPROVE, or HOLD verdict for a claim.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governorAdjudicateClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governorAdjudicateClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-runs the cited statutes independently and produces a COMMIT, APPROVE, or HOLD verdict for a claim.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} adjudicatedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [adjudicatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} statuteCitations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictOutcome
 */
export interface governorAdjudicateClaim extends ActionDefinition<governorAdjudicateClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governorAdjudicateClaim';
    description: 'Re-runs the cited statutes independently and produces a COMMIT, APPROVE, or HOLD verdict for a claim.';
    displayName: 'Governor Adjudicate Claim';
    modifiedEntities: {
      GovernorVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: governorAdjudicateClaim.ParamsDefinition;
    rid: 'ri.action.governor-adjudicate-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'governor-adjudicate-claim';

    signatures: governorAdjudicateClaim.Signatures;
  };
  apiName: 'governorAdjudicateClaim';
  type: 'action';
  unsanitizedApiName: 'governor-adjudicate-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const governorAdjudicateClaim: governorAdjudicateClaim = {
  apiName: 'governorAdjudicateClaim',
  type: 'action',
  unsanitizedApiName: 'governor-adjudicate-claim',
  osdkMetadata: $osdkMetadata,
};
