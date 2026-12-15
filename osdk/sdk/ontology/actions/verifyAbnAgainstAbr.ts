import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAbnAgainstAbr {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abnNumber: {
      displayName: 'AbnNumber';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityName: {
      displayName: 'EntityName';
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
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
   * Initiates an ABR lookup for the given ABN and records the verification outcome, flagging abn-unverified if the number cannot be confirmed.
   */
  export interface Params {
    readonly abnNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates an ABR lookup for the given ABN and records the verification outcome, flagging abn-unverified if the number cannot be confirmed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAbnAgainstAbr.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAbnAgainstAbr.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates an ABR lookup for the given ABN and records the verification outcome, flagging abn-unverified if the number cannot be confirmed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} abnNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyAbnAgainstAbr extends ActionDefinition<verifyAbnAgainstAbr.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAbnAgainstAbr';
    description: 'Initiates an ABR lookup for the given ABN and records the verification outcome, flagging abn-unverified if the number cannot be confirmed.';
    displayName: 'Verify ABN Against ABR';
    modifiedEntities: {
      AbnVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAbnAgainstAbr.ParamsDefinition;
    rid: 'ri.action.verify-abn-against-abr';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-abn-against-abr';

    signatures: verifyAbnAgainstAbr.Signatures;
  };
  apiName: 'verifyAbnAgainstAbr';
  type: 'action';
  unsanitizedApiName: 'verify-abn-against-abr';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAbnAgainstAbr: verifyAbnAgainstAbr = {
  apiName: 'verifyAbnAgainstAbr',
  type: 'action',
  unsanitizedApiName: 'verify-abn-against-abr',
  osdkMetadata: $osdkMetadata,
};
