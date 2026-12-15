import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManagedSystem } from './ManagedSystem.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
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

export namespace MaintenanceWindow {
  export type PropertyKeys =
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'endTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRecurring'
    | 'startTimestamp'
    | 'systemId'
    | 'systemRef'
    | 'updatedAt'
    | 'urgencyLevel'
    | 'validationDigest'
    | 'windowId';

  export interface Links {
    readonly governanceDecision: $SingleLinkAccessor<GovernanceDecision>;
    readonly managedSystem: $SingleLinkAccessor<ManagedSystem>;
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
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndTimestamp'
     */
    readonly endTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRecurring'
     */
    readonly isRecurring: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartTimestamp'
     */
    readonly startTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'UrgencyLevel'
     */
    readonly urgencyLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WindowId'
     */
    readonly windowId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaintenanceWindow, MaintenanceWindow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceWindow.Props = keyof MaintenanceWindow.Props,
  > = $Osdk.Instance<MaintenanceWindow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceWindow.Props = keyof MaintenanceWindow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaintenanceWindow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaintenanceWindow';
  primaryKeyApiName: 'windowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaintenanceWindow.ObjectSet;
    props: MaintenanceWindow.Props;
    linksType: MaintenanceWindow.Links;
    strictProps: MaintenanceWindow.StrictProps;
    requiredProps: 'windowId';
    apiName: 'MaintenanceWindow';
    description: 'A time-bounded window during which approved changes may be applied to a managed system.';
    displayName: 'Maintenance Window';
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
      governanceDecision: $ObjectMetadata.Link<GovernanceDecision, false>;
      managedSystem: $ObjectMetadata.Link<ManagedSystem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'windowId';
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
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndTimestamp'
       */
      endTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRecurring'
       */
      isRecurring: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartTimestamp'
       */
      startTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'UrgencyLevel'
       */
      urgencyLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WindowId'
       */
      windowId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.MaintenanceWindow';
    status: 'ACTIVE';
    titleProperty: 'windowId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaintenanceWindow = {
  type: 'object',
  apiName: 'MaintenanceWindow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'windowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaintenanceWindow',
  },
} satisfies MaintenanceWindow & { internalDoNotUseMetadata: { rid: string } } as MaintenanceWindow;
