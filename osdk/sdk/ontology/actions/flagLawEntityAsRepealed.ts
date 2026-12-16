import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagLawEntityAsRepealed {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalUri: {
      displayName: 'CanonicalUri';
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
    enactedAt: {
      displayName: 'EnactedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    lawId: {
      displayName: 'LawId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawType: {
      displayName: 'LawType';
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
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    textBytesHeldHere: {
      displayName: 'TextBytesHeldHere';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    textSha256: {
      displayName: 'TextSha256';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Mark a law entity as no longer in force by setting its isInForce property to false, triggering downstream relation re-evaluation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalUri: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lawId: ActionParam.PrimitiveType<'string'>;

    readonly lawType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly textBytesHeldHere?: ActionParam.PrimitiveType<'integer'> | null;

    readonly textSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a law entity as no longer in force by setting its isInForce property to false, triggering downstream relation re-evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagLawEntityAsRepealed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagLawEntityAsRepealed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a law entity as no longer in force by setting its isInForce property to false, triggering downstream relation re-evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} canonicalUri
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lawId
 * @param {ActionParam.PrimitiveType<"string">} lawType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"integer">} [textBytesHeldHere]
 * @param {ActionParam.PrimitiveType<"string">} [textSha256]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagLawEntityAsRepealed extends ActionDefinition<flagLawEntityAsRepealed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagLawEntityAsRepealed';
    description: 'Mark a law entity as no longer in force by setting its isInForce property to false, triggering downstream relation re-evaluation.';
    displayName: 'Flag Law Entity as Repealed';
    modifiedEntities: {
      LawEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: flagLawEntityAsRepealed.ParamsDefinition;
    rid: 'ri.action.flag-law-entity-as-repealed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-law-entity-as-repealed';

    signatures: flagLawEntityAsRepealed.Signatures;
  };
  apiName: 'flagLawEntityAsRepealed';
  type: 'action';
  unsanitizedApiName: 'flag-law-entity-as-repealed';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagLawEntityAsRepealed: flagLawEntityAsRepealed = {
  apiName: 'flagLawEntityAsRepealed',
  type: 'action',
  unsanitizedApiName: 'flag-law-entity-as-repealed',
  osdkMetadata: $osdkMetadata,
};
