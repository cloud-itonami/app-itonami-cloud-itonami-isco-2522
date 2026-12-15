import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openMaintenanceWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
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
    windowId: {
      displayName: 'WindowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new approved maintenance window for a managed system.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly systemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly systemRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new approved maintenance window for a managed system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openMaintenanceWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openMaintenanceWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new approved maintenance window for a managed system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [systemId]
 * @param {ActionParam.PrimitiveType<"string">} systemRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} windowId
 */
export interface openMaintenanceWindow extends ActionDefinition<openMaintenanceWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openMaintenanceWindow';
    description: 'Creates a new approved maintenance window for a managed system.';
    displayName: 'Open Maintenance Window';
    modifiedEntities: {
      MaintenanceWindow: {
        created: true;
        modified: false;
      };
    };
    parameters: openMaintenanceWindow.ParamsDefinition;
    rid: 'ri.action.open-maintenance-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-maintenance-window';

    signatures: openMaintenanceWindow.Signatures;
  };
  apiName: 'openMaintenanceWindow';
  type: 'action';
  unsanitizedApiName: 'open-maintenance-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const openMaintenanceWindow: openMaintenanceWindow = {
  apiName: 'openMaintenanceWindow',
  type: 'action',
  unsanitizedApiName: 'open-maintenance-window',
  osdkMetadata: $osdkMetadata,
};
