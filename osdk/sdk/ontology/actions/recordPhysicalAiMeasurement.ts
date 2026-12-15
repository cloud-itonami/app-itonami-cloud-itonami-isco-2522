import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPhysicalAiMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intervalEnd: {
      displayName: 'IntervalEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    intervalStart: {
      displayName: 'IntervalStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Ingests a measurement from the physical-AI bot for interval arithmetic validation.
   */
  export interface Params {
    readonly confidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intervalEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly intervalStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly systemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly systemRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a measurement from the physical-AI bot for interval arithmetic validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPhysicalAiMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPhysicalAiMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a measurement from the physical-AI bot for interval arithmetic validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intervalEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} intervalStart
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} [systemId]
 * @param {ActionParam.PrimitiveType<"string">} systemRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPhysicalAiMeasurement extends ActionDefinition<recordPhysicalAiMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPhysicalAiMeasurement';
    description: 'Ingests a measurement from the physical-AI bot for interval arithmetic validation.';
    displayName: 'Record Physical AI Measurement';
    modifiedEntities: {
      PhysicalAiMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPhysicalAiMeasurement.ParamsDefinition;
    rid: 'ri.action.record-physical-ai-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-physical-ai-measurement';

    signatures: recordPhysicalAiMeasurement.Signatures;
  };
  apiName: 'recordPhysicalAiMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-physical-ai-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPhysicalAiMeasurement: recordPhysicalAiMeasurement = {
  apiName: 'recordPhysicalAiMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-physical-ai-measurement',
  osdkMetadata: $osdkMetadata,
};
