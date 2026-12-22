# My AI World · Documentation

[Browse online](https://buildaiworld.github.io/docs/) · [Quick start](#quick-start) · [Directory map](#directory-map) · [Topic index](#topic-index) · [Link checks](.github/workflows/ci.yml) · [License](#license)

My AI World is a blockchain simulation where residents explore land, manage resources, and participate in governance. This repository connects the rules of the world to technical designs, implementation work, and evidence from development networks.

**Start with the question you want to answer.** The underlying specifications and work records are primarily in Simplified Chinese. This English index preserves their original section links.

## Quick start

| Goal | Start here |
| --- | --- |
| Follow exploration and land purchase | [M005 scope and acceptance criteria](planning/milestones/M005-exploration-and-purchase.md) · [DEV verification](verification/blockchain/M005.md) · [Settlement options](notes/M005.md) |
| Understand the world rules | [Requirements](requirements/README.md) · [Decisions](requirements/decisions/README.md) · [Protocol implementation order](requirements/technical/protocol-foundations.md) |
| Pick up development work | [Module boards](planning/README.md) · [Roadmap](planning/roadmap.md) · [Web handoff](planning/boards/web/iterations/round-01.md) · [Repository map](architecture/repositories.md#%E6%9C%AC%E5%9C%B0%E7%9B%AE%E5%BD%95%E4%B8%8E%E5%80%99%E9%80%89%E4%BB%93%E5%BA%93) · [World node](development/world-node/README.md) |
| Review the DEV contract redesign | [M004 plan](planning/milestones/M004-world-contracts.md) · [World rules and governance](architecture/world-contracts.md) · [Performance and acceptance](verification/blockchain/M004.md) |
| Integrate the Vara DEV interfaces | [v26 integration](development/blockchain/vara/vara-v26-abi.md) · [Candidate artifacts](verification/blockchain/round-4.md#bc-0407-%E5%80%99%E9%80%89%E6%9E%84%E5%BB%BA) · [Mainnet blockers](verification/blockchain/round-4.md#bc-0408-%E5%86%BB%E7%BB%93%E8%AF%84%E5%AE%A1) |
| Follow the game client and asset work | [M002 asset updates](planning/milestones/M002-dapp-resources.md) · [DApp work items](planning/README.md) · [Asset design](development/assets/README.md) |
| Use the shared libraries | [Public packages](https://github.com/BuildAIWorld/packages) · [Distribution](development/packages/README.md#pkg-0001-%E5%85%AC%E5%85%B1%E5%88%86%E5%8F%91) · [npm release checks](verification/packages/README.md#pkg-0002) · [Local document lookup](development/devops/README.md#%E5%A4%9A%E4%BB%93%E6%96%87%E6%A1%A3%E5%AE%9A%E4%BD%8D) |

To check a local copy, use Git and Python 3. From the docs repository root, run the same check as CI.

```sh
python3 .github/check-links.py
git diff --check
```

The checker reads tracked and unignored documents, verifies internal paths and heading targets, and checks directory guides. It does not fetch other repositories. No wallet or chain connection is required.

## Delivery and integration

- **World protocol** · [M001 handoff](verification/blockchain/handoff.md) · [Accepted and deferred items](planning/boards/blockchain/README.md#%E5%9F%BA%E7%A1%80%E4%B8%96%E7%95%8C%E5%BE%85%E5%8A%9E) · [Completed rounds](planning/boards/blockchain/iterations/README.md#%E5%9F%BA%E7%A1%80%E4%B8%96%E7%95%8C%E5%B7%B2%E5%AE%8C%E6%88%90) · [Four-round plan](development/blockchain/vara/vara-contracts.md#%E5%9F%BA%E7%A1%80%E5%8D%8F%E8%AE%AE%E6%94%B6%E5%B0%BE%E9%A1%BA%E5%BA%8F) · [Change log](changes/README.md)
- **Repository migration** · [Nine-repository plan](notes/repository-split.md) · [Layout checks](verification/integration/README.md#%E6%B5%8F%E8%A7%88%E5%99%A8%E4%B8%8E%E4%B8%96%E7%95%8C%E8%8A%82%E7%82%B9) · [First independent repositories](verification/integration/README.md#%E9%A6%96%E6%89%B9%E7%8B%AC%E7%AB%8B%E4%BB%93) · [Workspace and experiment split](verification/devops/README.md#ops-0002)
- **Project context** · [Chain and documentation ownership](architecture/boundaries.md#%E9%93%BE%E5%AE%9E%E7%8E%B0%E4%B8%8E%E6%96%87%E6%A1%A3%E5%BD%92%E5%B1%9E) · [Original game concept](notes/feature-outlook.md)

The four-round handoff covers DEV evidence. Review the specific deployment, interface snapshot, and open blockers before treating a feature as available. The v26 candidate is separate from the default web deployment.

<a name="文档树与职责"></a>

## Directory map

```text
docs/
├── README.md                    Entry points and topic index
├── AGENTS.md                    Repository instructions
├── .github/                     Local link checker, CI and Pages
├── site/                        Static documentation build and verification
├── notes/                       Ideas, trade-offs, and unresolved questions
├── experiments/                 Inputs, reproduction steps, and observations
├── requirements/                Confirmed behavior and constraints
│   ├── functional/              Player actions, world rules, and governance
│   ├── technical/               Protocol, security, and compatibility
│   └── decisions/               Cross-cutting decisions and rationale
├── architecture/                Interfaces, ownership, and repository map
├── development/<module>/        Designs, snapshots, and operating procedures
├── planning/                    Roadmap and unassigned work
│   ├── milestones/              Cross-module goals and acceptance criteria
│   └── boards/<module>/         Work items, backlog, and iteration summaries
├── verification/                Evidence, limitations, and integration checks
├── changes/                     Requirements, architecture, and module history
├── templates/                   Work item, acceptance, and change templates
└── assets/                      Documentation illustrations
```

<a name="按阶段查找"></a>

## Follow a change

| Stage | Reference |
| --- | --- |
| Discuss an idea | [Game UI library](notes/web-ui.md) · [Game home and globe](notes/world-home.md) · [Vara terrain and exploration](notes/vara-terrain.md) · [Notes](notes/README.md) · [Documentation site design](notes/docs-pages.md) |
| Reproduce a prototype | [Catalog](experiments/README.md) · [Run instructions](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · [Experiment board](planning/boards/experiments/README.md) |
| Agree on behavior | [Functional requirements](requirements/functional/README.md) · [Technical requirements](requirements/technical/README.md) · [Decisions](requirements/decisions/README.md) |
| Locate the implementation | [Architecture](architecture/README.md) · [Module guides](development/README.md) |
| Track delivery | [Planning](planning/README.md) · [Milestones](planning/milestones/README.md) · [Board conventions](planning/boards/README.md) |
| Check outcomes | [Verification](verification/README.md) · [Integration](verification/integration/README.md) |
| Trace earlier rules | [Change history](changes/README.md) |

<a name="按主题查找"></a>

## Topic index

Read the evidence first, then check the applicable requirements, design, and source README. Historical snapshots describe their recorded versions.

| Topic | Implementation and evidence | Requirements and decisions | Design and operations |
| --- | --- | --- | --- |
| Council | [Repository](https://github.com/BuildAIWorld/council/blob/main/README.md) · [Board](planning/boards/council/README.md) · [Verification](verification/council/README.md) | [Public and office roles](requirements/functional/governance/project-console.md) · [Static site constraints](requirements/technical/project-console.md) | [Public forum](development/council/public-forum.md) · [Project council](development/council/project-council.md) · [Shared design](development/council/README.md) · [Contract domains](development/blockchain/contract-domains.md) · [Website draft](notes/open-questions.md#%E9%9D%99%E6%80%81%E5%AE%98%E7%BD%91%E4%B8%8E%E5%85%A5%E5%8F%A3) |
| Native authority and cross-region surveys | [Round 4](verification/blockchain/round-4.md) · [Treasury boundary](verification/blockchain/round-4.md#%E6%9C%AC%E5%9C%B0%E6%97%A2%E6%9C%89%E4%B8%96%E7%95%8C) | [Player transfers and project appointments](requirements/functional/governance/project-roles.md#%E7%8E%A9%E5%AE%B6%E4%BA%A4%E6%8E%A5%E4%B8%8E%E9%A1%B9%E7%9B%AE%E6%8E%88%E6%9D%83) | [Native tests](development/blockchain/vara/vara-project-control.md#%E5%8F%97%E9%99%90%E5%8E%9F%E7%94%9F%E6%8E%88%E6%9D%83%E6%A0%B8%E5%AF%B9) · [Final round](development/blockchain/frontier.md#%E7%AC%AC%E5%9B%9B%E8%BD%AE%E6%9C%AB%E8%BD%AE%E5%A4%8D%E6%B5%8B) |
| Single-signer genesis | [Coverage](verification/blockchain/foundations.md#%E7%AC%AC%E5%9B%9B%E8%BD%AE%E9%AA%8C%E6%94%B6%E5%9F%BA%E7%BA%BF) | [Office handover](requirements/functional/governance/project-roles.md) · [Single-wallet rules](requirements/technical/world-registry.md#%E5%8D%95%E9%92%B1%E5%8C%85%E5%88%9B%E4%B8%96%E4%B8%8E%E8%81%8C%E5%8A%A1%E5%8F%98%E6%9B%B4) | [Native authority](development/blockchain/vara/vara-project-control.md#%E7%AC%AC%E5%9B%9B%E8%BD%AE%E8%81%8C%E6%9D%83%E4%BA%A4%E6%8E%A5%E8%AE%BE%E8%AE%A1) · [Release criteria](development/blockchain/vara/vara-contracts.md#%E7%AC%AC%E5%9B%9B%E8%BD%AE%E6%94%B6%E5%B0%BE%E4%B8%8E%E5%87%BA%E5%8F%A3) |
| Governance and succession | [Round 3](verification/blockchain/round-3.md#%E7%AC%AC%E4%B8%89%E8%BD%AE%E6%B2%BB%E7%90%86%E4%B8%8E%E4%BA%A7%E5%87%BA%E7%BB%A7%E4%BB%BB) | [Dual approval](requirements/technical/world-registry.md#%E4%B8%A4%E6%9D%A1%E7%8B%AC%E7%AB%8B%E7%9A%84%E4%BA%A4%E6%8E%A5%E8%B7%AF%E5%BE%84) | [v25 interfaces](development/blockchain/vara/vara-v25-abi.md) |
| World foundations | [Rounds 1 and 2](verification/blockchain/rounds-1-2.md) | [Continental protocol](requirements/technical/protocol-foundations.md) | [v24 manifest and replay](development/blockchain/vara/vara-v24-abi.md) · [Implementation order](development/blockchain/vara/vara-contracts.md#%E5%9F%BA%E7%A1%80%E5%8D%8F%E8%AE%AE%E6%94%B6%E5%B0%BE%E9%A1%BA%E5%BA%8F) · [Release policy](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#release-and-compatibility) |
| Technical and world approval | [Acceptance](verification/blockchain/foundations.md#%E5%8F%8C%E8%BD%A8%E6%B2%BB%E7%90%86%E9%AA%8C%E6%94%B6) | [Separate mandates](requirements/technical/world-registry.md#%E7%A0%94%E5%8F%91%E4%B8%8E%E4%B8%96%E7%95%8C%E6%B2%BB%E7%90%86%E5%88%86%E7%A6%BB) | [v21 extension](development/blockchain/vara/vara-v21-abi.md) · [Approval checks](development/blockchain/foundations.md#%E5%8F%8C%E9%87%8D%E6%89%B9%E5%87%86%E7%9A%84%E6%A0%B8%E9%AA%8C%E8%A7%84%E5%88%99) · [Delivery order](development/blockchain/vara/vara-contracts.md#%E5%9F%BA%E7%A1%80%E5%8D%8F%E8%AE%AE%E6%94%B6%E5%B0%BE%E9%A1%BA%E5%BA%8F) |
| Contract design | [Extension gaps](verification/blockchain/foundations.md#%E9%80%9A%E7%94%A8%E6%89%A9%E5%B1%95%E9%AA%8C%E6%94%B6%E6%B8%85%E5%8D%95) | [Entities and resources](requirements/technical/protocol-foundations.md#%E9%80%9A%E7%94%A8%E5%AE%9E%E4%BD%93%E4%B8%8E%E8%B5%84%E6%BA%90%E6%89%A9%E5%B1%95) · [Admission and revocation](requirements/technical/protocol-foundations.md#%E7%8B%AC%E7%AB%8B%E4%B8%9A%E5%8A%A1%E5%87%86%E5%85%A5%E4%B8%8E%E5%B1%85%E6%B0%91%E8%B5%84%E4%BA%A7) | [Program boundaries](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#contract-design-principles) · [Ledger ownership](development/blockchain/foundations.md#%E9%80%9A%E7%94%A8%E5%AE%9E%E4%BD%93%E4%B8%8E%E8%B5%84%E6%BA%90%E7%9A%84%E8%B4%A6%E6%9C%AC%E8%BE%B9%E7%95%8C) · [Vara sequence](development/blockchain/vara/vara-contracts.md#%E5%9F%BA%E7%A1%80%E5%8D%8F%E8%AE%AE%E6%94%B6%E5%B0%BE%E9%A1%BA%E5%BA%8F) |
| Pre-genesis infrastructure | [Evidence](verification/blockchain/foundations.md) | [Priorities](requirements/technical/protocol-foundations.md) | [Long-term interfaces](development/blockchain/foundations.md) · [v20 workshop](development/blockchain/vara/vara-v20-abi.md) · [v19 surface](development/blockchain/vara/vara-v19-abi.md) · [v13 signatures](development/blockchain/vara/vara-v13-abi.md) · [v14 catalog](development/blockchain/vara/vara-v14-abi.md) · [v15 identity](development/blockchain/vara/vara-v15-abi.md) |
| Wallets and world identity | [System overview](architecture/overview.md) · [Ledger interface](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) | [Architecture](requirements/technical/architecture.md) · [Protocol rules](requirements/technical/protocol-foundations.md) | [Vara plan](development/blockchain/vara/vara-contracts.md) · [Local operations](development/blockchain/vara/vara.md) |
| World registry | [Initial grants](verification/blockchain/registry.md) · [Implementation matrix](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md#genesis-rule-levels) | [Change policy](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#rule-change-policy) · [Succession](requirements/technical/world-registry.md) | [Activation](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md#initial-authorization) |
| Catalogs and issuance | [Offline checks](verification/blockchain/registry.md#%E7%9B%AE%E5%BD%95%E6%89%A9%E5%B1%95%E7%9A%84%E7%A6%BB%E7%BA%BF%E9%AA%8C%E8%AF%81) · [Catalog limits](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md#catalog-limits) | [Types and instances](requirements/technical/world-registry.md#%E7%B1%BB%E5%9E%8B%E7%B4%A0%E6%9D%90%E4%B8%8E%E5%AE%9E%E4%BE%8B) · [Passports](requirements/functional/identity/world-passport.md) | [Program layers](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#programs-catalogs-and-ownership) · [Public assets](development/assets/community-assets.md) |
| Travel and discovery | [Coverage](verification/blockchain/frontier.md) | [Arrival and passage](requirements/functional/land/frontier.md) · [Land grid](requirements/functional/land/land-grid.md) | [v23 interfaces](development/blockchain/vara/vara-v23-abi.md) · [Algorithms](development/blockchain/frontier.md) |
| Seasons and weather | [Limits](verification/blockchain/frontier.md#%E5%9C%B0%E8%A1%A8%E4%B8%8E%E6%B0%94%E5%80%99) | [Daylight and seasons](requirements/functional/world/climate.md) · [Continent directions](requirements/functional/world/continent.md#%E9%A6%96%E9%A1%B5%E7%9A%84%E5%A4%A7%E9%99%86%E9%80%89%E6%8B%A9%E4%B8%8E%E6%96%B9%E5%90%91%E5%90%8E%E7%BB%AD%E5%89%8D%E7%AB%AF) | [Block estimates](development/blockchain/vara/vara-v17-clock.md#%E9%93%BE%E4%B8%8A%E6%9C%9F%E9%99%90%E5%AF%B9%E7%85%A7) · [v18 dates](development/blockchain/vara/vara-v18-clock.md) · [v17 clock](development/blockchain/vara/vara-v17-clock.md) · [v16 interfaces](development/blockchain/vara/vara-v16-abi.md) · [v22 climate](development/blockchain/vara/vara-v22-abi.md) · [Rendering](requirements/functional/world/climate.md#%E5%90%8E%E7%BB%AD%E5%89%8D%E7%AB%AF%E4%B8%8E-3d-%E7%B4%A0%E6%9D%90) · [Environment checks](development/blockchain/climate.md) |
| Asset pack updates | [Review checklist](development/assets/README.md#%E6%8C%89%E4%BB%BB%E5%8A%A1%E9%98%85%E8%AF%BB) · [Acceptance plan](verification/assets/resource-packs.md) | [Dynamic content](requirements/functional/community-assets.md#%E5%93%AA%E4%BA%9B%E5%86%85%E5%AE%B9%E8%83%BD%E7%8B%AC%E7%AB%8B%E6%9B%B4%E6%96%B0) · [Format and permissions](requirements/technical/resource-packs.md#a11-%E6%A0%BC%E5%BC%8F%E5%87%86%E5%85%A5) | [Declarative visuals](development/assets/resource-packs.md#%E5%A4%96%E8%A7%82%E7%8A%B6%E6%80%81%E5%92%8C%E5%8A%A8%E7%94%BB%E7%A4%BA%E4%BE%8B) · [Cache and revocation](development/assets/resource-lifecycle.md) |
| Asset ownership | [Board](planning/boards/assets/README.md) · [Verification](verification/assets/assets.md) | [Publishing rights](requirements/functional/community-assets.md) · [Data restrictions](requirements/technical/resource-packs.md) | [Building example](development/assets/resource-packs.md) · [Public release](development/assets/community-assets.md) |
| Homes and caches | [Storage checks](verification/assets/assets.md) | [Replica proposals](notes/node-storage.md) · [Construction](requirements/functional/land/phase-b-building.md) | [Deployment options](notes/world-services.md) · [Local validation](notes/node-storage-design.md) |
| Countries and economy | [Contracts](development/blockchain/vara/vara-contracts.md) | [Founding](requirements/functional/governance/founding.md) · [Discussion](notes/founding.md) · [Passports](requirements/functional/identity/world-passport.md) · [Economy](requirements/functional/economy/economy.md) | [Project treasury](development/blockchain/vara/vara-project-control.md) |
| Experiments | [Test coverage](verification/experiments/README.md) | [World growth](experiments/simulation/world-evolution.md) · [Replicas](experiments/infrastructure/neighborhood.md) · [Blueprints](experiments/infrastructure/blueprint.md) | [Isolation rules](development/experiments/README.md) |
| Early discussions | [Blueprints](notes/blueprints.md) · [Replicas](notes/neighborhood.md) · [Home sessions](notes/home-network.md) | Historical context | No release commitment |

<a name="维护约定"></a>

## Contributing

Read [AGENTS.md](AGENTS.md) and the nearest directory guide. Keep open questions in notes. Promote confirmed requirements into the appropriate specification before implementation. Track delivery on the owning module's board and record observed results and gaps under verification.

Keep current rules and the [change log](changes/README.md) in sync. Source repositories own their technical README files, build steps, and tests. Use the [templates](templates/README.md) and [illustration guide](assets/README.md) for new records.

## License

[GNU GPL v3.0 or later with the Classpath exception 2.0](LICENSE)

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
