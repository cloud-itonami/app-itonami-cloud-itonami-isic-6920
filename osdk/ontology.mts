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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6920 under ADR-2608130100 and ADR-0093.",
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

export const objEngagementIntake = defineObject({
  apiName: "EngagementIntake",
  displayName: "Engagement Intake",
  pluralDisplayName: "Engagement Intakes",
  description: "Represents a new accounting or audit engagement request received by the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeDate: ts(),
    engagementType: str(),
    scopeDescription: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndependenceScreening = defineObject({
  apiName: "IndependenceScreening",
  displayName: "Independence Screening",
  pluralDisplayName: "Independence Screenings",
  description: "Records the independence assessment performed before commencing an engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    threatLevel: str(),
    safeguardsApplied: str(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditOpinion = defineObject({
  apiName: "AuditOpinion",
  displayName: "Audit Opinion",
  pluralDisplayName: "Audit Opinions",
  description: "The formal audit opinion issued upon completion of an audit engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opinionDate: ts(),
    opinionType: str(),
    findingsCount: int(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxFilingSubmission = defineObject({
  apiName: "TaxFilingSubmission",
  displayName: "Tax Filing Submission",
  pluralDisplayName: "Tax Filing Submissions",
  description: "Tracks a tax filing prepared and submitted on behalf of an engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingDate: ts(),
    filingType: str(),
    amountDue: dbl(),
    isSubmitted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeLedger = defineObject({
  apiName: "PracticeLedger",
  displayName: "Practice Ledger",
  pluralDisplayName: "Practice Ledgers",
  description: "Central accounting ledger tracking all financial transactions for the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postingDate: ts(),
    accountCode: str(),
    amount: dbl(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorporateIntelRecord = defineObject({
  apiName: "CorporateIntelRecord",
  displayName: "Corporate Intelligence Record",
  pluralDisplayName: "Corporate Intelligence Records",
  description: "Corporate intelligence data gathered during engagement research and risk assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    researchDate: ts(),
    entityName: str(),
    riskScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasScreening = defineLink({
  apiName: "engagementHasScreening",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndependenceScreening,
    metadata: {
      apiName: "engagementIntake",
      displayName: "engagementIntake",
      pluralDisplayName: "engagementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementProducesOpinion = defineLink({
  apiName: "engagementProducesOpinion",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "auditOpinions",
      displayName: "auditOpinions",
      pluralDisplayName: "auditOpinions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditOpinion,
    metadata: {
      apiName: "engagementIntake",
      displayName: "engagementIntake",
      pluralDisplayName: "engagementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementGeneratesFiling = defineLink({
  apiName: "engagementGeneratesFiling",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "taxFilings",
      displayName: "taxFilings",
      pluralDisplayName: "taxFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxFilingSubmission,
    metadata: {
      apiName: "engagementIntake",
      displayName: "engagementIntake",
      pluralDisplayName: "engagementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementInformsIntel = defineLink({
  apiName: "engagementInformsIntel",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "intelRecords",
      displayName: "intelRecords",
      pluralDisplayName: "intelRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorporateIntelRecord,
    metadata: {
      apiName: "engagementIntake",
      displayName: "engagementIntake",
      pluralDisplayName: "engagementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpinionPostsToLedger = defineLink({
  apiName: "opinionPostsToLedger",
  one: {
    object: objAuditOpinion,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeLedger,
    metadata: {
      apiName: "auditOpinion",
      displayName: "auditOpinion",
      pluralDisplayName: "auditOpinion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEngagementIntake = defineCreateObjectAction({
  objectType: objEngagementIntake,
  apiName: "register-engagement-intake",
  displayName: "Register Engagement Intake",
  description: "Creates a new engagement intake record when a prospective engagement request is received.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeDate: reqTs(),
    engagementType: reqStr(),
    scopeDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductIndependenceScreening = defineCreateObjectAction({
  objectType: objIndependenceScreening,
  apiName: "conduct-independence-screening",
  displayName: "Conduct Independence Screening",
  description: "Initiates and records the independence assessment for an engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    threatLevel: reqStr(),
    safeguardsApplied: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAuditOpinion = defineCreateObjectAction({
  objectType: objAuditOpinion,
  apiName: "issue-audit-opinion",
  displayName: "Issue Audit Opinion",
  description: "Finalizes and issues the formal audit opinion for a completed engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opinionDate: reqTs(),
    opinionType: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTaxFiling = defineCreateObjectAction({
  objectType: objTaxFilingSubmission,
  apiName: "submit-tax-filing",
  displayName: "Submit Tax Filing",
  description: "Marks a tax filing as prepared and submitted to the relevant authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingDate: reqTs(),
    filingType: reqStr(),
    amountDue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileLedgerEntry = defineCreateObjectAction({
  objectType: objPracticeLedger,
  apiName: "reconcile-ledger-entry",
  displayName: "Reconcile Ledger Entry",
  description: "Marks a ledger entry as reconciled against source documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postingDate: reqTs(),
    accountCode: reqStr(),
    amount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCorporateIntel = defineCreateObjectAction({
  objectType: objCorporateIntelRecord,
  apiName: "verify-corporate-intel",
  displayName: "Verify Corporate Intelligence",
  description: "Marks corporate intelligence data as verified through secondary sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    researchDate: reqTs(),
    entityName: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
