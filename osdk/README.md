<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/effect-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-effect-actor-v1`
- **Display Name**: Effect Actor System
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `effectActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `effectActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorRef` (PK: `entityId`) — A typed reference to an actor instance within the Effect v3 actor system, providing message-sending capabilities.
- `ActorSystem` (PK: `entityId`) — The top-level actor system that manages the lifecycle of all actors, supervision trees, and runtime resources.
- `Mailbox` (PK: `entityId`) — A backpressure-aware message queue associated with an actor, preventing resource exhaustion under high load.
- `Message` (PK: `entityId`) — A type-safe message envelope sent between actors, carrying payload data and metadata.
- `Supervisor` (PK: `entityId`) — A fault-tolerant supervision node that monitors child actors and applies recovery strategies with exponential backoff.
- `Persistence` (PK: `entityId`) — A persistence module enabling event-sourced or snapshot-based state storage for actors.
