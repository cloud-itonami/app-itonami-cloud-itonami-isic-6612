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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6612 under ADR-2608130100 and ADR-0093.",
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

export const objAccountHolder = defineObject({
  apiName: "AccountHolder",
  displayName: "Account Holder",
  pluralDisplayName: "Account Holders",
  description: "An entity that maintains a brokerage account for securities or commodity trading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    accountType: str(),
    riskTolerance: int(),
    kycCompleted: bool(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderInstruction = defineObject({
  apiName: "OrderInstruction",
  displayName: "Order Instruction",
  pluralDisplayName: "Order Instructions",
  description: "A directive to buy or sell a security or commodity contract on behalf of an account holder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentCode: str(),
    side: str(),
    quantity: int(),
    limitPrice: dbl(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeExecution = defineObject({
  apiName: "TradeExecution",
  displayName: "Trade Execution",
  pluralDisplayName: "Trade Executions",
  description: "A confirmed execution record resulting from a filled order instruction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    executionPrice: dbl(),
    executedQuantity: int(),
    venue: str(),
    settled: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGate = defineObject({
  apiName: "ComplianceGate",
  displayName: "Compliance Gate",
  pluralDisplayName: "Compliance Gates",
  description: "A regulatory or internal compliance check that must pass before an order or trade proceeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateType: str(),
    passed: bool(),
    reviewerId: str(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrokeragePhase = defineObject({
  apiName: "BrokeragePhase",
  displayName: "Brokerage Phase",
  pluralDisplayName: "Brokerage Phases",
  description: "A named phase in the brokerage state machine lifecycle (intake, gate, file, execute, settle).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    status: str(),
    enteredAt: ts(),
    exitedAt: ts(),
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
  description: "Enriched corporate data used for suitability assessment and counterparty risk evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectName: str(),
    creditScore: int(),
    sanctionsFlag: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoldsAccount = defineLink({
  apiName: "holdsAccount",
  one: {
    object: objAccountHolder,
    metadata: {
      apiName: "orderInstructions",
      displayName: "orderInstructions",
      pluralDisplayName: "orderInstructions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderInstruction,
    metadata: {
      apiName: "accountHolder",
      displayName: "accountHolder",
      pluralDisplayName: "accountHolder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFillsOrder = defineLink({
  apiName: "fillsOrder",
  one: {
    object: objOrderInstruction,
    metadata: {
      apiName: "tradeExecutions",
      displayName: "tradeExecutions",
      pluralDisplayName: "tradeExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeExecution,
    metadata: {
      apiName: "orderInstruction",
      displayName: "orderInstruction",
      pluralDisplayName: "orderInstruction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatesExecution = defineLink({
  apiName: "gatesExecution",
  one: {
    object: objComplianceGate,
    metadata: {
      apiName: "gatedExecutions",
      displayName: "gatedExecutions",
      pluralDisplayName: "gatedExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeExecution,
    metadata: {
      apiName: "complianceGate",
      displayName: "complianceGate",
      pluralDisplayName: "complianceGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksPhase = defineLink({
  apiName: "tracksPhase",
  one: {
    object: objBrokeragePhase,
    metadata: {
      apiName: "phasedOrders",
      displayName: "phasedOrders",
      pluralDisplayName: "phasedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderInstruction,
    metadata: {
      apiName: "brokeragePhase",
      displayName: "brokeragePhase",
      pluralDisplayName: "brokeragePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInformsSuitability = defineLink({
  apiName: "informsSuitability",
  one: {
    object: objCorporateIntelRecord,
    metadata: {
      apiName: "informedAccounts",
      displayName: "informedAccounts",
      pluralDisplayName: "informedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccountHolder,
    metadata: {
      apiName: "corporateIntelRecord",
      displayName: "corporateIntelRecord",
      pluralDisplayName: "corporateIntelRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenAccount = defineCreateObjectAction({
  objectType: objAccountHolder,
  apiName: "open-account",
  displayName: "Open Account",
  description: "Create a new brokerage account holder record and initiate KYC verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    accountType: reqStr(),
    riskTolerance: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileOrder = defineCreateObjectAction({
  objectType: objOrderInstruction,
  apiName: "file-order",
  displayName: "File Order",
  description: "Submit a new buy or sell order instruction linked to an account holder.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentCode: reqStr(),
    side: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteTrade = defineCreateObjectAction({
  objectType: objTradeExecution,
  apiName: "execute-trade",
  displayName: "Execute Trade",
  description: "Record a trade execution against a filled order instruction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    executionPrice: reqDbl(),
    executedQuantity: reqInt(),
    venue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCompliance = defineCreateObjectAction({
  objectType: objComplianceGate,
  apiName: "evaluate-compliance",
  displayName: "Evaluate Compliance",
  description: "Run a compliance gate check and record the pass/fail outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateType: reqStr(),
    passed: reqBool(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePhase = defineCreateObjectAction({
  objectType: objBrokeragePhase,
  apiName: "advance-phase",
  displayName: "Advance Phase",
  description: "Transition the brokerage lifecycle to the next phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshIntelligence = defineCreateObjectAction({
  objectType: objCorporateIntelRecord,
  apiName: "refresh-intelligence",
  displayName: "Refresh Intelligence",
  description: "Trigger a data refresh for a corporate intelligence record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectName: reqStr(),
    creditScore: reqInt(),
    sanctionsFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
