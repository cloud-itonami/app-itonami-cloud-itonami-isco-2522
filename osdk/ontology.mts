import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2522 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaintenanceWindow = defineObject({
  apiName: "MaintenanceWindow",
  displayName: "Maintenance Window",
  pluralDisplayName: "Maintenance Windows",
  description: "A time-bounded window during which approved changes may be applied to a managed system.",
  primaryKeyPropertyApiName: "windowId",
  titlePropertyApiName: "windowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    windowId: str(),
    systemRef: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    isRecurring: bool(),
    urgencyLevel: int(),
    systemId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChangeFreeze = defineObject({
  apiName: "ChangeFreeze",
  displayName: "Change Freeze",
  pluralDisplayName: "Change Freezes",
  description: "A registered interval during which no changes may be applied to a system; urgency does not override a freeze.",
  primaryKeyPropertyApiName: "freezeId",
  titlePropertyApiName: "freezeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    freezeId: str(),
    systemRef: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    reason: str(),
    isActive: bool(),
    systemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The output of the governor node in the langgraph StateGraph (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    changeRequestId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChangeRequest = defineObject({
  apiName: "ChangeRequest",
  displayName: "Change Request",
  pluralDisplayName: "Change Requests",
  description: "An intake artifact representing a proposed change to a managed system, entering the langgraph pipeline.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    systemRef: str(),
    proposedIntervalStart: ts(),
    proposedIntervalEnd: ts(),
    urgencyClaim: int(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiMeasurement = defineObject({
  apiName: "PhysicalAiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A measurement record produced by the physical-AI bot (physai_measure.py) for interval arithmetic validation.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    systemRef: str(),
    measuredAt: ts(),
    intervalStart: ts(),
    intervalEnd: ts(),
    confidence: dbl(),
    systemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManagedSystem = defineObject({
  apiName: "ManagedSystem",
  displayName: "Managed System",
  pluralDisplayName: "Managed Systems",
  description: "A community IT system under administration, tracked by the sysadmin actor and governor.",
  primaryKeyPropertyApiName: "systemId",
  titlePropertyApiName: "systemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    systemId: str(),
    systemName: str(),
    environment: str(),
    ownerActor: str(),
    lastAuditAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSystemHasMaintenanceWindow = defineLink({
  apiName: "systemHasMaintenanceWindow",
  one: {
    object: objManagedSystem,
    metadata: {
      apiName: "maintenanceWindows",
      displayName: "maintenanceWindows",
      pluralDisplayName: "maintenanceWindows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceWindow,
    metadata: {
      apiName: "managedSystem",
      displayName: "managedSystem",
      pluralDisplayName: "managedSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "systemId",
});

export const linkSystemHasChangeFreeze = defineLink({
  apiName: "systemHasChangeFreeze",
  one: {
    object: objManagedSystem,
    metadata: {
      apiName: "changeFreezes",
      displayName: "changeFreezes",
      pluralDisplayName: "changeFreezes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChangeFreeze,
    metadata: {
      apiName: "managedSystem",
      displayName: "managedSystem",
      pluralDisplayName: "managedSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "systemId",
});

export const linkChangeRequestEvaluatedBy = defineLink({
  apiName: "changeRequestEvaluatedBy",
  one: {
    object: objChangeRequest,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "changeRequest",
      displayName: "changeRequest",
      pluralDisplayName: "changeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkSystemMeasuredBy = defineLink({
  apiName: "systemMeasuredBy",
  one: {
    object: objManagedSystem,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAiMeasurement,
    metadata: {
      apiName: "managedSystem",
      displayName: "managedSystem",
      pluralDisplayName: "managedSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "systemId",
});

export const linkGovernanceDecisionReferences = defineLink({
  apiName: "governanceDecisionReferences",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "referencedWindows",
      displayName: "referencedWindows",
      pluralDisplayName: "referencedWindows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceWindow,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionSubmitChangeRequest = defineCreateObjectAction({
  objectType: objChangeRequest,
  apiName: "submit-change-request",
  displayName: "Submit Change Request",
  description: "Creates a new change request entering the langgraph intake pipeline for governance evaluation.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    systemRef: reqStr(),
    proposedIntervalStart: reqTs(),
    proposedIntervalEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Human-in-the-loop approval of a governor decision, satisfying the human-approval interrupt requirement.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    changeRequestId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterChangeFreeze = defineCreateObjectAction({
  objectType: objChangeFreeze,
  apiName: "register-change-freeze",
  displayName: "Register Change Freeze",
  description: "Registers a new change freeze interval on a managed system; urgency does not override.",
  status: "active",
  parameterConfiguration: {
    freezeId: reqStr(),
    systemRef: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysicalAiMeasurement = defineCreateObjectAction({
  objectType: objPhysicalAiMeasurement,
  apiName: "record-physical-ai-measurement",
  displayName: "Record Physical AI Measurement",
  description: "Ingests a measurement from the physical-AI bot for interval arithmetic validation.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    systemRef: reqStr(),
    measuredAt: reqTs(),
    intervalStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenMaintenanceWindow = defineCreateObjectAction({
  objectType: objMaintenanceWindow,
  apiName: "open-maintenance-window",
  displayName: "Open Maintenance Window",
  description: "Creates a new approved maintenance window for a managed system.",
  status: "active",
  parameterConfiguration: {
    windowId: reqStr(),
    systemRef: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
