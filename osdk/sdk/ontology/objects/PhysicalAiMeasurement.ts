import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManagedSystem } from './ManagedSystem.js';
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

export namespace PhysicalAiMeasurement {
  export type PropertyKeys =
    | 'confidence'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intervalEnd'
    | 'intervalStart'
    | 'measuredAt'
    | 'measurementId'
    | 'systemId'
    | 'systemRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly managedSystem: $SingleLinkAccessor<ManagedSystem>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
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
     *   display name: 'IntervalEnd'
     */
    readonly intervalEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntervalStart'
     */
    readonly intervalStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredAt'
     */
    readonly measuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SystemId'
     */
    readonly systemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SystemRef'
     */
    readonly systemRef: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PhysicalAiMeasurement, PhysicalAiMeasurement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicalAiMeasurement.Props = keyof PhysicalAiMeasurement.Props,
  > = $Osdk.Instance<PhysicalAiMeasurement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicalAiMeasurement.Props = keyof PhysicalAiMeasurement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhysicalAiMeasurement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhysicalAiMeasurement';
  primaryKeyApiName: 'measurementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhysicalAiMeasurement.ObjectSet;
    props: PhysicalAiMeasurement.Props;
    linksType: PhysicalAiMeasurement.Links;
    strictProps: PhysicalAiMeasurement.StrictProps;
    requiredProps: 'measurementId';
    apiName: 'PhysicalAiMeasurement';
    description: 'A measurement record produced by the physical-AI bot (physai_measure.py) for interval arithmetic validation.';
    displayName: 'Physical AI Measurement';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      managedSystem: $ObjectMetadata.Link<ManagedSystem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'measurementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IntervalEnd'
       */
      intervalEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntervalStart'
       */
      intervalStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredAt'
       */
      measuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemId'
       */
      systemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemRef'
       */
      systemRef: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PhysicalAiMeasurement';
    status: 'ACTIVE';
    titleProperty: 'measurementId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhysicalAiMeasurement = {
  type: 'object',
  apiName: 'PhysicalAiMeasurement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'measurementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhysicalAiMeasurement',
  },
} satisfies PhysicalAiMeasurement & { internalDoNotUseMetadata: { rid: string } } as PhysicalAiMeasurement;
