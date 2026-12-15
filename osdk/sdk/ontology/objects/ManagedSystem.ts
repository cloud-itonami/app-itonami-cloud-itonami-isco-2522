import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaintenanceWindow } from './MaintenanceWindow.js';
import type { ChangeFreeze } from './ChangeFreeze.js';
import type { PhysicalAiMeasurement } from './PhysicalAiMeasurement.js';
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

export namespace ManagedSystem {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'environment'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastAuditAt'
    | 'ownerActor'
    | 'systemId'
    | 'systemName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly changeFreezes: ChangeFreeze.ObjectSet;
    readonly maintenanceWindows: MaintenanceWindow.ObjectSet;
    readonly measurements: PhysicalAiMeasurement.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'Environment'
     */
    readonly environment: $PropType['string'] | undefined;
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
     *   display name: 'LastAuditAt'
     */
    readonly lastAuditAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerActor'
     */
    readonly ownerActor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SystemId'
     */
    readonly systemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SystemName'
     */
    readonly systemName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ManagedSystem, ManagedSystem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManagedSystem.Props = keyof ManagedSystem.Props,
  > = $Osdk.Instance<ManagedSystem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManagedSystem.Props = keyof ManagedSystem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManagedSystem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManagedSystem';
  primaryKeyApiName: 'systemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManagedSystem.ObjectSet;
    props: ManagedSystem.Props;
    linksType: ManagedSystem.Links;
    strictProps: ManagedSystem.StrictProps;
    requiredProps: 'systemId';
    apiName: 'ManagedSystem';
    description: 'A community IT system under administration, tracked by the sysadmin actor and governor.';
    displayName: 'Managed System';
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
      changeFreezes: $ObjectMetadata.Link<ChangeFreeze, true>;
      maintenanceWindows: $ObjectMetadata.Link<MaintenanceWindow, true>;
      measurements: $ObjectMetadata.Link<PhysicalAiMeasurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'systemId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'Environment'
       */
      environment: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastAuditAt'
       */
      lastAuditAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerActor'
       */
      ownerActor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemId'
       */
      systemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemName'
       */
      systemName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ManagedSystem';
    status: 'ACTIVE';
    titleProperty: 'systemId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManagedSystem = {
  type: 'object',
  apiName: 'ManagedSystem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'systemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManagedSystem',
  },
} satisfies ManagedSystem & { internalDoNotUseMetadata: { rid: string } } as ManagedSystem;
