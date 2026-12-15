import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitChangeRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    proposedIntervalEnd: {
      displayName: 'ProposedIntervalEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedIntervalStart: {
      displayName: 'ProposedIntervalStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    systemRef: {
      displayName: 'SystemRef';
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
    urgencyClaim: {
      displayName: 'UrgencyClaim';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new change request entering the langgraph intake pipeline for governance evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedIntervalEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedIntervalStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly systemRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyClaim?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new change request entering the langgraph intake pipeline for governance evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitChangeRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitChangeRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new change request entering the langgraph intake pipeline for governance evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedIntervalEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedIntervalStart
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} systemRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyClaim]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitChangeRequest extends ActionDefinition<submitChangeRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitChangeRequest';
    description: 'Creates a new change request entering the langgraph intake pipeline for governance evaluation.';
    displayName: 'Submit Change Request';
    modifiedEntities: {
      ChangeRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitChangeRequest.ParamsDefinition;
    rid: 'ri.action.submit-change-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-change-request';

    signatures: submitChangeRequest.Signatures;
  };
  apiName: 'submitChangeRequest';
  type: 'action';
  unsanitizedApiName: 'submit-change-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitChangeRequest: submitChangeRequest = {
  apiName: 'submitChangeRequest',
  type: 'action',
  unsanitizedApiName: 'submit-change-request',
  osdkMetadata: $osdkMetadata,
};
