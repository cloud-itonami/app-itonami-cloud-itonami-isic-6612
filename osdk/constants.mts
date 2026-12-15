export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6612" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-661-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.securitiescommoditybrokerage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6612" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 6612 Brokerage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for security and commodity contracts brokerage covering account intake, order filing, trade execution, and regulatory governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/securities-commodity-brokerage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AccountHolder": "entityId",
  "OrderInstruction": "entityId",
  "TradeExecution": "entityId",
  "ComplianceGate": "entityId",
  "BrokeragePhase": "entityId",
  "CorporateIntelRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-account": {
    "objectType": "AccountHolder",
    "primaryKey": "entityId"
  },
  "file-order": {
    "objectType": "OrderInstruction",
    "primaryKey": "entityId"
  },
  "execute-trade": {
    "objectType": "TradeExecution",
    "primaryKey": "entityId"
  },
  "evaluate-compliance": {
    "objectType": "ComplianceGate",
    "primaryKey": "entityId"
  },
  "advance-phase": {
    "objectType": "BrokeragePhase",
    "primaryKey": "entityId"
  },
  "refresh-intelligence": {
    "objectType": "CorporateIntelRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
