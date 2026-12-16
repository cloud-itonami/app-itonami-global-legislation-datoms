import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyLawRelationConfidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    extractionMethod: {
      displayName: 'ExtractionMethod';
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
    lawId: {
      displayName: 'LawId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relationId: {
      displayName: 'RelationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationType: {
      displayName: 'RelationType';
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
    sourceLawId: {
      displayName: 'SourceLawId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLawId: {
      displayName: 'TargetLawId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Update the confidence score and verification timestamp for a law relation after manual or automated review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lawId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly relationId: ActionParam.PrimitiveType<'string'>;

    readonly relationType: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceLawId: ActionParam.PrimitiveType<'string'>;

    readonly targetLawId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the confidence score and verification timestamp for a law relation after manual or automated review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyLawRelationConfidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyLawRelationConfidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the confidence score and verification timestamp for a law relation after manual or automated review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [confidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [extractionMethod]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [lawId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} relationId
 * @param {ActionParam.PrimitiveType<"string">} relationType
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceLawId
 * @param {ActionParam.PrimitiveType<"string">} targetLawId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyLawRelationConfidence extends ActionDefinition<verifyLawRelationConfidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyLawRelationConfidence';
    description: 'Update the confidence score and verification timestamp for a law relation after manual or automated review.';
    displayName: 'Verify Law Relation Confidence';
    modifiedEntities: {
      LawRelation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyLawRelationConfidence.ParamsDefinition;
    rid: 'ri.action.verify-law-relation-confidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-law-relation-confidence';

    signatures: verifyLawRelationConfidence.Signatures;
  };
  apiName: 'verifyLawRelationConfidence';
  type: 'action';
  unsanitizedApiName: 'verify-law-relation-confidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyLawRelationConfidence: verifyLawRelationConfidence = {
  apiName: 'verifyLawRelationConfidence',
  type: 'action',
  unsanitizedApiName: 'verify-law-relation-confidence',
  osdkMetadata: $osdkMetadata,
};
