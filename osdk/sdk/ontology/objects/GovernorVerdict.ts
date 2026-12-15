import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExpenseClaim } from './ExpenseClaim.js';
import type { TaxStatuteProvision } from './TaxStatuteProvision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GovernorVerdict {
  export type PropertyKeys =
    | 'claimId'
    | 'createdAt'
    | 'decision'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFinal'
    | 'rationale'
    | 'statutesCited'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdictId'
    | 'verdictTimestamp';

  export interface Links {
    readonly citedProvisions: TaxStatuteProvision.ObjectSet;
    readonly claim: $SingleLinkAccessor<ExpenseClaim>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Decision'
     */
    readonly decision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinal'
     */
    readonly isFinal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutesCited'
     */
    readonly statutesCited: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerdictId'
     */
    readonly verdictId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerdictTimestamp'
     */
    readonly verdictTimestamp: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GovernorVerdict, GovernorVerdict.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorVerdict.Props = keyof GovernorVerdict.Props,
  > = $Osdk.Instance<GovernorVerdict, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorVerdict.Props = keyof GovernorVerdict.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorVerdict extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorVerdict';
  primaryKeyApiName: 'verdictId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorVerdict.ObjectSet;
    props: GovernorVerdict.Props;
    linksType: GovernorVerdict.Links;
    strictProps: GovernorVerdict.StrictProps;
    requiredProps: 'verdictId';
    apiName: 'GovernorVerdict';
    description: "The independent governor's decision on a claim — commit, approve, or hold — re-running applicable statutes.";
    displayName: '裁定 (Governor Verdict)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      citedProvisions: $ObjectMetadata.Link<TaxStatuteProvision, true>;
      claim: $ObjectMetadata.Link<ExpenseClaim, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verdictId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Decision'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinal'
       */
      isFinal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutesCited'
       */
      statutesCited: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerdictId'
       */
      verdictId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerdictTimestamp'
       */
      verdictTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.GovernorVerdict';
    status: 'ACTIVE';
    titleProperty: 'verdictId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorVerdict = {
  type: 'object',
  apiName: 'GovernorVerdict',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verdictId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorVerdict',
  },
} satisfies GovernorVerdict & { internalDoNotUseMetadata: { rid: string } } as GovernorVerdict;
