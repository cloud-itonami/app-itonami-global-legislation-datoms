import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegalSource } from './LegalSource.js';
import type { LawRelation } from './LawRelation.js';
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

export namespace LawEntity {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'canonicalUri'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'lawId'
    | 'lawType'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceId'
    | 'textBytesHeldHere'
    | 'textSha256'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly lawRelations: LawRelation.ObjectSet;
    readonly legalSource: $SingleLinkAccessor<LegalSource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalUri'
     */
    readonly canonicalUri: $PropType['string'] | undefined;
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
     *   display name: 'EnactedAt'
     */
    readonly enactedAt: $PropType['timestamp'] | undefined;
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
    readonly lawId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LawType'
     */
    readonly lawType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TextBytesHeldHere'
     */
    readonly textBytesHeldHere: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TextSha256'
     */
    readonly textSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LawEntity, LawEntity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LawEntity.Props = keyof LawEntity.Props,
  > = $Osdk.Instance<LawEntity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LawEntity.Props = keyof LawEntity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LawEntity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LawEntity';
  primaryKeyApiName: 'lawId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LawEntity.ObjectSet;
    props: LawEntity.Props;
    linksType: LawEntity.Links;
    strictProps: LawEntity.StrictProps;
    requiredProps: 'lawId';
    apiName: 'LawEntity';
    description: 'An individual law or bill in the corpus layer, identified by a canonical URI and referenced by SHA-256 hash to its full text stored in an external DataLad dataset.';
    displayName: 'Law Entity';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      lawRelations: $ObjectMetadata.Link<LawRelation, true>;
      legalSource: $ObjectMetadata.Link<LegalSource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lawId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalUri'
       */
      canonicalUri: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnactedAt'
       */
      enactedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      lawId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LawType'
       */
      lawType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TextBytesHeldHere'
       */
      textBytesHeldHere: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TextSha256'
       */
      textSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.LawEntity';
    status: 'ACTIVE';
    titleProperty: 'lawId';
    type: 'object';
    visibility: undefined;
  };
}

export const LawEntity = {
  type: 'object',
  apiName: 'LawEntity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lawId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LawEntity',
  },
} satisfies LawEntity & { internalDoNotUseMetadata: { rid: string } } as LawEntity;
