import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteCorpusManifestShard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    builtFrom: {
      displayName: 'BuiltFrom';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    datasetName: {
      displayName: 'DatasetName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityCount: {
      displayName: 'EntityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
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
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relativePath: {
      displayName: 'RelativePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shardIndex: {
      displayName: 'ShardIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shardSha256: {
      displayName: 'ShardSha256';
      multiplicity: false;
      nullable: true;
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
   * Promote a newly built corpus shard into the active manifest by verifying its SHA-256 hash and entity count.
   */
  export interface Params {
    readonly builtFrom?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly relativePath: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shardIndex: ActionParam.PrimitiveType<'integer'>;

    readonly shardSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a newly built corpus shard into the active manifest by verifying its SHA-256 hash and entity count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteCorpusManifestShard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteCorpusManifestShard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a newly built corpus shard into the active manifest by verifying its SHA-256 hash and entity count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [builtFrom]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [entityCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} relativePath
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} shardIndex
 * @param {ActionParam.PrimitiveType<"string">} [shardSha256]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteCorpusManifestShard extends ActionDefinition<promoteCorpusManifestShard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteCorpusManifestShard';
    description: 'Promote a newly built corpus shard into the active manifest by verifying its SHA-256 hash and entity count.';
    displayName: 'Promote Corpus Manifest Shard';
    modifiedEntities: {
      CorpusManifestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteCorpusManifestShard.ParamsDefinition;
    rid: 'ri.action.promote-corpus-manifest-shard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-corpus-manifest-shard';

    signatures: promoteCorpusManifestShard.Signatures;
  };
  apiName: 'promoteCorpusManifestShard';
  type: 'action';
  unsanitizedApiName: 'promote-corpus-manifest-shard';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteCorpusManifestShard: promoteCorpusManifestShard = {
  apiName: 'promoteCorpusManifestShard',
  type: 'action',
  unsanitizedApiName: 'promote-corpus-manifest-shard',
  osdkMetadata: $osdkMetadata,
};
