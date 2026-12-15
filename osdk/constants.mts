export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2522" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-252-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitysystemsadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2522" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Systems Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2522 (Systems Administrators) ontology modeling maintenance windows, change freezes, governance decisions, and physical-AI measurement for community IT infrastructure." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-systems-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaintenanceWindow": "windowId",
  "ChangeFreeze": "freezeId",
  "GovernanceDecision": "decisionId",
  "ChangeRequest": "requestId",
  "PhysicalAiMeasurement": "measurementId",
  "ManagedSystem": "systemId"
} as const;
export const ACTION_BINDINGS = {
  "submit-change-request": {
    "objectType": "ChangeRequest",
    "primaryKey": "requestId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "register-change-freeze": {
    "objectType": "ChangeFreeze",
    "primaryKey": "freezeId"
  },
  "record-physical-ai-measurement": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "measurementId"
  },
  "open-maintenance-window": {
    "objectType": "MaintenanceWindow",
    "primaryKey": "windowId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
