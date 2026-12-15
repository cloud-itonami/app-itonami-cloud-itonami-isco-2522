import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeRequestId: {
      displayName: 'ChangeRequestId';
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
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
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
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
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
  };

  /**
   * Human-in-the-loop approval of a governor decision, satisfying the human-approval interrupt requirement.
   */
  export interface Params {
    readonly changeRequestId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human-in-the-loop approval of a governor decision, satisfying the human-approval interrupt requirement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human-in-the-loop approval of a governor decision, satisfying the human-approval interrupt requirement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeRequestId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernanceDecision extends ActionDefinition<approveGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernanceDecision';
    description: 'Human-in-the-loop approval of a governor decision, satisfying the human-approval interrupt requirement.';
    displayName: 'Approve Governance Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.approve-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governance-decision';

    signatures: approveGovernanceDecision.Signatures;
  };
  apiName: 'approveGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'approve-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernanceDecision: approveGovernanceDecision = {
  apiName: 'approveGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'approve-governance-decision',
  osdkMetadata: $osdkMetadata,
};
