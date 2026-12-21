# 区块链看板

[全部看板](../../README.md) · [待办池](backlog.md) · [迭代](iterations/README.md) · [技术说明](../../../development/blockchain/README.md) · [验证](../../../verification/blockchain/README.md)

[基础世界四轮](../../../verification/blockchain/handoff.md)已完成隔离 DEV 交付，本阶段无剩余实施项。[上层业务接入](../../../development/blockchain/vara/vara-v26-abi.md#上层业务接入清单)限新建实例，正式创世与发布仍受阻。

## 基础世界待办

[4A 财务复验](#bc-0401) · [4B 物理规则复核](#bc-0406) · [第四轮计划](../../../development/blockchain/vara/vara-contracts.md#第四轮收尾与出口) · [验收基线](../../../verification/blockchain/foundations.md#第四轮验收基线) · [历轮结果](iterations/README.md#基础世界已完成)

### 4A 职务与交接

#### BC-0401

**4A-1 · Done · 隔离 DEV**　原生否决自身移除、移除后失权及延迟变更已复验，保留默认延迟。[验证与限制](../../../verification/blockchain/round-4.md#bc-0401-原生代理)

#### BC-0402

**4A-2 · Done · 隔离 DEV**　单人签名创建 P 与新世界，委员全空，未启用的岗位无人代行。[验证与限制](../../../verification/blockchain/round-4.md#bc-0402-单签名人创世)

#### BC-0403

**4A-3 · Done · 隔离 DEV**　财务扩员与替换不改收款人。同组重建可保留旧记录，轮换工具拒绝复用。[验证与限制](../../../verification/blockchain/round-4.md#bc-0403-财务轮换)

#### BC-0404

**4A-4 · Done · 隔离 DEV**　G1 与技术单席换任、辞职、撤销、过期及并发保护。玩家交接仍须签收。[验证与限制](../../../verification/blockchain/round-4.md#bc-0404-项目授权与玩家签收)

#### BC-0405

**4A-5 · Done · 隔离 DEV**　预留业务双重批准、治理单独撤销、预设委员演练。空委员无交接通道。[验证与限制](../../../verification/blockchain/round-4.md#bc-0405-业务准入)

### 4B 至 4D 收尾

#### BC-0406

**4B · Done · 隔离 DEV**　单账本地形抽样、跨区末轮回放、竞探原付款人入账和超时义务。[验证与限制](../../../verification/blockchain/round-4.md#bc-0406-物理规则)

#### BC-0407

**4C · Done · 隔离 DEV**　候选接口一致性、权限、资产、继任与成本样本。[验证与限制](../../../verification/blockchain/round-4.md#bc-0407-候选构建)

#### BC-0408

**4D · Done · 隔离 DEV**　交付 DEV 接口与主网阻断清单。[离线构建与接口锁复测](../../../verification/blockchain/handoff.md#收尾复测)通过。正式冻结另行确认。[验证与限制](../../../verification/blockchain/round-4.md#bc-0408-冻结评审)

### 单独决策

**Deferred**　委员会组建、失联恢复、游戏应急岗首次组建按[待议边界](../../../notes/open-questions.md#单席换任与应急边界)保留。既有权力不足时不增设兜底管理员。

**Blocked · 主网**　[七项发布门槛](../../../verification/blockchain/round-4.md#bc-0408-冻结评审)须逐项提交证据、单独授权发布。

链仓独立安装、SDK 测试和 Wasm 复验归[OPS-0001](../devops/README.md#ops-0001)。
