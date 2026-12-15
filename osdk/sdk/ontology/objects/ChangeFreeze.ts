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

export namespace ChangeFreeze {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endTimestamp'
    | 'executionMode'
    | 'freezeId'
    | 'governanceStatus'
    | 'isActive'
    | 'reason'
    | 'startTimestamp'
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
     *   display name: 'FreezeId'
     */
    readonly freezeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Reason'
     */
    readonly reason: $PropType['string'] | undefined;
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
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChangeFreeze, ChangeFreeze.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChangeFreeze.Props = keyof ChangeFreeze.Props,
  > = $Osdk.Instance<ChangeFreeze, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChangeFreeze.Props = keyof ChangeFreeze.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChangeFreeze extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChangeFreeze';
  primaryKeyApiName: 'freezeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChangeFreeze.ObjectSet;
    props: ChangeFreeze.Props;
    linksType: ChangeFreeze.Links;
    strictProps: ChangeFreeze.StrictProps;
    requiredProps: 'freezeId';
    apiName: 'ChangeFreeze';
    description: 'A registered interval during which no changes may be applied to a system; urgency does not override a freeze.';
    displayName: 'Change Freeze';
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
    primaryKeyApiName: 'freezeId';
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
       *   display name: 'FreezeId'
       */
      freezeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Reason'
       */
      reason: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ChangeFreeze';
    status: 'ACTIVE';
    titleProperty: 'freezeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChangeFreeze = {
  type: 'object',
  apiName: 'ChangeFreeze',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'freezeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChangeFreeze',
  },
} satisfies ChangeFreeze & { internalDoNotUseMetadata: { rid: string } } as ChangeFreeze;
