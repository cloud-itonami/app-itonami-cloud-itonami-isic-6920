export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-692-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.accountingauditpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6920" as const;
export const ONTOLOGY_DISPLAY_NAME = "Accounting & Audit Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6920 accounting, bookkeeping and auditing activities covering engagement intake, independence screening, audit-opinion issuance and tax-filing submission." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/accounting-audit-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementIntake": "entityId",
  "IndependenceScreening": "entityId",
  "AuditOpinion": "entityId",
  "TaxFilingSubmission": "entityId",
  "PracticeLedger": "entityId",
  "CorporateIntelRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-engagement-intake": {
    "objectType": "EngagementIntake",
    "primaryKey": "entityId"
  },
  "conduct-independence-screening": {
    "objectType": "IndependenceScreening",
    "primaryKey": "entityId"
  },
  "issue-audit-opinion": {
    "objectType": "AuditOpinion",
    "primaryKey": "entityId"
  },
  "submit-tax-filing": {
    "objectType": "TaxFilingSubmission",
    "primaryKey": "entityId"
  },
  "reconcile-ledger-entry": {
    "objectType": "PracticeLedger",
    "primaryKey": "entityId"
  },
  "verify-corporate-intel": {
    "objectType": "CorporateIntelRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
