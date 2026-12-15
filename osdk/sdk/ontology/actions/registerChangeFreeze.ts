import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerChangeFreeze {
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freezeId: {
      displayName: 'FreezeId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reason: {
      displayName: 'Reason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    systemId: {
      displayName: 'SystemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new change freeze interval on a managed system; urgency does not override.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freezeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reason?: ActionParam.PrimitiveType<'string'> | null;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly systemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly systemRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new change freeze interval on a managed system; urgency does not override.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerChangeFreeze.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerChangeFreeze.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new change freeze interval on a managed system; urgency does not override.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} freezeId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [reason]
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [systemId]
 * @param {ActionParam.PrimitiveType<"string">} systemRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerChangeFreeze extends ActionDefinition<registerChangeFreeze.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerChangeFreeze';
    description: 'Registers a new change freeze interval on a managed system; urgency does not override.';
    displayName: 'Register Change Freeze';
    modifiedEntities: {
      ChangeFreeze: {
        created: true;
        modified: false;
      };
    };
    parameters: registerChangeFreeze.ParamsDefinition;
    rid: 'ri.action.register-change-freeze';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-change-freeze';

    signatures: registerChangeFreeze.Signatures;
  };
  apiName: 'registerChangeFreeze';
  type: 'action';
  unsanitizedApiName: 'register-change-freeze';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerChangeFreeze: registerChangeFreeze = {
  apiName: 'registerChangeFreeze',
  type: 'action',
  unsanitizedApiName: 'register-change-freeze',
  osdkMetadata: $osdkMetadata,
};
