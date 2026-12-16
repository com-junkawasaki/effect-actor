export const REPO_FULL_NAME = "com-junkawasaki/effect-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-effect-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.effectactor" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiEffectActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Effect Actor System" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a production-ready actor system built on Effect v3 with Merkle DAG topology, fault-tolerant supervision, and type-safe messaging." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "effectActorToRepositoryAnchor",
    "fromObject": "ActorRef",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "effectActorToCanonicalParent",
    "fromObject": "ActorRef",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/effect-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorRef": "entityId",
  "ActorSystem": "entityId",
  "Mailbox": "entityId",
  "Message": "entityId",
  "Supervisor": "entityId",
  "Persistence": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "spawn-actor": {
    "objectType": "ActorRef",
    "primaryKey": "entityId"
  },
  "deliver-message": {
    "objectType": "Message",
    "primaryKey": "entityId"
  },
  "restart-actor": {
    "objectType": "ActorRef",
    "primaryKey": "entityId"
  },
  "terminate-system": {
    "objectType": "ActorSystem",
    "primaryKey": "entityId"
  },
  "flush-mailbox": {
    "objectType": "Mailbox",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
