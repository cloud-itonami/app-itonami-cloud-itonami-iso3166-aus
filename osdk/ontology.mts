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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-aus under ADR-2608130100 and ADR-0093.",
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

export const objStatutoryRequirement = defineObject({
  apiName: "StatutoryRequirement",
  displayName: "Statutory Requirement",
  pluralDisplayName: "Statutory Requirements",
  description: "A single legal or regulatory requirement from the Australian statute catalog that governs market-entry eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    requirementText: str(),
    severity: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAbnVerificationRecord = defineObject({
  apiName: "AbnVerificationRecord",
  displayName: "ABN Verification Record",
  pluralDisplayName: "ABN Verification Records",
  description: "Verification outcome for an Australian Business Number against the ABR registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    abnNumber: str(),
    verificationStatus: str(),
    entityName: str(),
    verifiedAt: ts(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPresenceObligation = defineObject({
  apiName: "PresenceObligation",
  displayName: "Presence Obligation",
  pluralDisplayName: "Presence Obligations",
  description: "A physical or operational presence requirement that an entity must satisfy to enter the Australian market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    isMandatory: bool(),
    severity: str(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureEntry = defineObject({
  apiName: "RegionalCultureEntry",
  displayName: "Regional Culture Catalog Entry",
  pluralDisplayName: "Regional Culture Catalog Entrys",
  description: "A single entry in the Australia-level regional-culture catalog (dishes, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    name: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry lifecycle for an entity seeking to operate in Australia.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorDecision = defineObject({
  apiName: "ComplianceGovernorDecision",
  displayName: "Compliance Governor Decision",
  pluralDisplayName: "Compliance Governor Decisions",
  description: "An audit-ledger entry recording a governor decision on market-entry eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    decidedAt: ts(),
    isFinal: bool(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatutoryRequirementAppliesToPhase = defineLink({
  apiName: "statutoryRequirementAppliesToPhase",
  one: {
    object: objStatutoryRequirement,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "statutoryRequirements",
      displayName: "statutoryRequirements",
      pluralDisplayName: "statutoryRequirements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAbnVerificationSupportsPhase = defineLink({
  apiName: "abnVerificationSupportsPhase",
  one: {
    object: objAbnVerificationRecord,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "abnVerifications",
      displayName: "abnVerifications",
      pluralDisplayName: "abnVerifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPresenceObligationGatesPhase = defineLink({
  apiName: "presenceObligationGatesPhase",
  one: {
    object: objPresenceObligation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "presenceObligations",
      displayName: "presenceObligations",
      pluralDisplayName: "presenceObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionResolvesPhase = defineLink({
  apiName: "governorDecisionResolvesPhase",
  one: {
    object: objComplianceGovernorDecision,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureEntryInformsGovernor = defineLink({
  apiName: "cultureEntryInformsGovernor",
  one: {
    object: objRegionalCultureEntry,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorDecision,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyAbnAgainstAbr = defineCreateObjectAction({
  objectType: objAbnVerificationRecord,
  apiName: "verify-abn-against-abr",
  displayName: "Verify ABN Against ABR",
  description: "Initiates an ABR lookup for the given ABN and records the verification outcome, flagging abn-unverified if the number cannot be confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    abnNumber: reqStr(),
    verificationStatus: reqStr(),
    entityName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluatePresenceObligation = defineCreateObjectAction({
  objectType: objPresenceObligation,
  apiName: "evaluate-presence-obligation",
  displayName: "Evaluate Presence Obligation",
  description: "Runs the compliance check for a presence obligation and updates the lastEvaluatedAt timestamp and isMandatory status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a phase from IN_PROGRESS to COMPLETED or BLOCKED based on governor evaluation and outstanding HARD flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objComplianceGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends a new decision to the audit ledger with a cryptographic hash for tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogEntry = defineCreateObjectAction({
  objectType: objRegionalCultureEntry,
  apiName: "ingest-culture-catalog-entry",
  displayName: "Ingest Culture Catalog Entry",
  description: "Adds a new regional-culture catalog entry with mandatory source provenance; rejects entries without a verified sourceUrl.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    name: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
