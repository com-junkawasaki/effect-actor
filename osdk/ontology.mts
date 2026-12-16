import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorRef = defineObject({
  apiName: "ActorRef",
  displayName: "Actor Reference",
  pluralDisplayName: "Actor References",
  description: "A typed reference to an actor instance within the Effect v3 actor system, providing message-sending capabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorPath: str(),
    isActive: bool(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorSystem = defineObject({
  apiName: "ActorSystem",
  displayName: "Actor System",
  pluralDisplayName: "Actor Systems",
  description: "The top-level actor system that manages the lifecycle of all actors, supervision trees, and runtime resources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    isTerminated: bool(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMailbox = defineObject({
  apiName: "Mailbox",
  displayName: "Mailbox",
  pluralDisplayName: "Mailboxs",
  description: "A backpressure-aware message queue associated with an actor, preventing resource exhaustion under high load.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capacity: int(),
    pendingCount: int(),
    isOverflowing: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMessage = defineObject({
  apiName: "Message",
  displayName: "Message",
  pluralDisplayName: "Messages",
  description: "A type-safe message envelope sent between actors, carrying payload data and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    payloadSize: int(),
    sentAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisor = defineObject({
  apiName: "Supervisor",
  displayName: "Supervisor",
  pluralDisplayName: "Supervisors",
  description: "A fault-tolerant supervision node that monitors child actors and applies recovery strategies with exponential backoff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    strategy: str(),
    maxRetries: int(),
    lastRestartAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersistence = defineObject({
  apiName: "Persistence",
  displayName: "Persistence",
  pluralDisplayName: "Persistences",
  description: "A persistence module enabling event-sourced or snapshot-based state storage for actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storageBackend: str(),
    snapshotInterval: int(),
    lastSnapshotAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSystemContainsActor = defineLink({
  apiName: "systemContainsActor",
  one: {
    object: objActorSystem,
    metadata: {
      apiName: "actorRefs",
      displayName: "actorRefs",
      pluralDisplayName: "actorRefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRef,
    metadata: {
      apiName: "actorSystem",
      displayName: "actorSystem",
      pluralDisplayName: "actorSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHasMailbox = defineLink({
  apiName: "actorHasMailbox",
  one: {
    object: objActorRef,
    metadata: {
      apiName: "mailboxes",
      displayName: "mailboxes",
      pluralDisplayName: "mailboxes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailbox,
    metadata: {
      apiName: "actorRef",
      displayName: "actorRef",
      pluralDisplayName: "actorRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorReceivesMessage = defineLink({
  apiName: "actorReceivesMessage",
  one: {
    object: objMessage,
    metadata: {
      apiName: "recipientActorRefs",
      displayName: "recipientActorRefs",
      pluralDisplayName: "recipientActorRefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRef,
    metadata: {
      apiName: "message",
      displayName: "message",
      pluralDisplayName: "message",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupervisorMonitorsActor = defineLink({
  apiName: "supervisorMonitorsActor",
  one: {
    object: objSupervisor,
    metadata: {
      apiName: "monitoredActorRefs",
      displayName: "monitoredActorRefs",
      pluralDisplayName: "monitoredActorRefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRef,
    metadata: {
      apiName: "supervisor",
      displayName: "supervisor",
      pluralDisplayName: "supervisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorUsesPersistence = defineLink({
  apiName: "actorUsesPersistence",
  one: {
    object: objActorRef,
    metadata: {
      apiName: "persistenceModules",
      displayName: "persistenceModules",
      pluralDisplayName: "persistenceModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersistence,
    metadata: {
      apiName: "actorRef",
      displayName: "actorRef",
      pluralDisplayName: "actorRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "effectActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "effectActorGovernedRecords",
      displayName: "effectActorGovernedRecords",
      pluralDisplayName: "effectActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRef,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "effectActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "effectActorDomainItems",
      displayName: "effectActorDomainItems",
      pluralDisplayName: "effectActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRef,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSpawnActor = defineCreateObjectAction({
  objectType: objActorRef,
  apiName: "spawn-actor",
  displayName: "Spawn Actor",
  description: "Creates a new actor instance within the actor system under a given supervisor path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorPath: reqStr(),
    isActive: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeliverMessage = defineCreateObjectAction({
  objectType: objMessage,
  apiName: "deliver-message",
  displayName: "Deliver Message",
  description: "Dispatches a message to the target actor's mailbox with timeout protection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageType: reqStr(),
    payloadSize: reqInt(),
    sentAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestartActor = defineCreateObjectAction({
  objectType: objActorRef,
  apiName: "restart-actor",
  displayName: "Restart Actor",
  description: "Restarts a failed actor using the supervisor's recovery strategy with exponential backoff.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorPath: reqStr(),
    isActive: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTerminateSystem = defineCreateObjectAction({
  objectType: objActorSystem,
  apiName: "terminate-system",
  displayName: "Terminate System",
  description: "Gracefully shuts down the actor system, stopping all supervised actors and flushing mailboxes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    systemName: reqStr(),
    isTerminated: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlushMailbox = defineCreateObjectAction({
  objectType: objMailbox,
  apiName: "flush-mailbox",
  displayName: "Flush Mailbox",
  description: "Processes all pending messages in the mailbox up to the current capacity limit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capacity: reqInt(),
    pendingCount: reqInt(),
    isOverflowing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
