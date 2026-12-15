import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorVerdict } from './GovernorVerdict.js';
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

export namespace TaxStatuteProvision {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lawId'
    | 'provisionId'
    | 'provisionText'
    | 'retrievedAt'
    | 'retrievedVia'
    | 'reviewMethod'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdictId';

  export interface Links {
    readonly verdict: $SingleLinkAccessor<GovernorVerdict>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LawId'
     */
    readonly lawId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionId'
     */
    readonly provisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProvisionText'
     */
    readonly provisionText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedVia'
     */
    readonly retrievedVia: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewMethod'
     */
    readonly reviewMethod: $PropType['string'] | undefined;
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
    readonly verdictId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxStatuteProvision, TaxStatuteProvision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxStatuteProvision.Props = keyof TaxStatuteProvision.Props,
  > = $Osdk.Instance<TaxStatuteProvision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxStatuteProvision.Props = keyof TaxStatuteProvision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxStatuteProvision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxStatuteProvision';
  primaryKeyApiName: 'provisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxStatuteProvision.ObjectSet;
    props: TaxStatuteProvision.Props;
    linksType: TaxStatuteProvision.Links;
    strictProps: TaxStatuteProvision.StrictProps;
    requiredProps: 'provisionId';
    apiName: 'TaxStatuteProvision';
    description: 'A specific provision from Japanese tax law enforced by the governor, with provenance of retrieval.';
    displayName: '税法条文 (Tax Statute Provision)';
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
      verdict: $ObjectMetadata.Link<GovernorVerdict, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LawId'
       */
      lawId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionId'
       */
      provisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionText'
       */
      provisionText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedVia'
       */
      retrievedVia: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewMethod'
       */
      reviewMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
      verdictId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxStatuteProvision';
    status: 'ACTIVE';
    titleProperty: 'provisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxStatuteProvision = {
  type: 'object',
  apiName: 'TaxStatuteProvision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxStatuteProvision',
  },
} satisfies TaxStatuteProvision & { internalDoNotUseMetadata: { rid: string } } as TaxStatuteProvision;
