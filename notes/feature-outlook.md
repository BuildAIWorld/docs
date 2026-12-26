# 游戏功能展望 · 多语言原稿

[草稿索引](README.md) · [现行需求](../requirements/README.md) · [实现与验收](../verification/README.md)

以下为项目首页原有的规划说明，各语言的模型计费说明已按[Agent Token 需求](../requirements/functional/economy/economy.md#agent-token-与模型服务)同步修订。已确认部分以现行需求为准，尚未决定的细节不作为开发授权。涉及销毁的内容是目标设计，当前[锁存和实际销毁分开核验](../verification/blockchain/round-4.md#bc-0408-冻结评审)。

## Planned features

### From settlements to countries

- **[Founding a country](founding.md).** Residents will be able to sign a charter together. Founding a country changes jurisdiction while preserving existing titles and resource limits. The requirements for founding are still under review.
- **[Passports and citizenship](../requirements/functional/identity/world-passport.md).** Each country will issue its own passports and currency and manage its treasury. A passport will let you represent a country in territorial expansion. Independent exploration will remain open to everyone.
- **[Governance](../requirements/functional/governance/fiscal-governance.md).** In democratic countries, eligible citizens will vote on taxes and presidential pay. Voting will require a stake and a valid passport held for a minimum period. Thresholds are still under review.
- **[A persistent world](../requirements/functional/world/continent.md).** The goal is a world that never resets, with verifiable terrain and resource limits fixed at genesis. Public gameplay and additional continents such as Ethereum and BSC are still ahead.

### Building and trade

- **[AI construction](../requirements/functional/land/phase-b-building.md).** Describe a house, room, or piece of furniture. Preview the blueprint across adjoining plots, check material costs, and sign to build. Reusable designs can be shared through [player-run nodes](neighborhood.md).
- **[Trade and ownership](../requirements/functional/land/phase-a-world.md).** Sell resources and finished goods. Permanent structures transfer with the land. Movable items retain their own ownership records.

### [The player economy](../requirements/functional/economy/economy.md)

Players will use the native currency of their continent (VARA on Vara) to buy Agent Token and pay for model usage based on input and output tokens. Construction and goods will be priced in national currencies. For example, you could design a table, build it with wood you gathered, and sell it to fund another project.

On Vara, the native token will pay for passports, exploration, and network fees. The design calls for burning the entire **0.01 VARA** fee for each newly revealed plot. A country’s passport revenue, government land sales, and taxes will go to its treasury.

## 计划功能

### 从聚落到国家

- **[共同建国](founding.md)**。居民可以联署建国章程。建国改变行政管辖，原有产权和资源上限保持不变。具体成立条件仍在讨论。
- **[护照与公民身份](../requirements/functional/identity/world-passport.md)**。各国将发行自己的护照和货币，管理独立国库。持照者可代表国家拓疆，普通探索仍对所有人开放。
- **[社会治理](../requirements/functional/governance/fiscal-governance.md)**。民主国家的合格公民可投票决定税收和总统薪酬。投票需要质押，并持有本国有效护照达到规定时长。具体门槛待定。
- **[持续演进的世界](../requirements/functional/world/continent.md)**。正式世界计划永久保留进度，创世时锁定可验证的地貌和资源上限。公共网络玩法及 Ethereum、BSC 等新大陆尚未开放。

### 建造与交易

- **[AI 辅助建造](../requirements/functional/land/phase-b-building.md)**。用自然语言描述房屋、房间或家具，在相邻地块上预览蓝图，核对材料成本后签名建造。可通过[玩家运行的世界节点](neighborhood.md)分享可复用的设计。
- **[资产交易与产权转移](../requirements/functional/land/phase-a-world.md)**。玩家可以出售资源和成品。固定建筑随土地一并交付，可移动物品独立记录产权。

### [玩家经济](../requirements/functional/economy/economy.md)

玩家用所在大陆的原生币（首发 VARA）购买 Agent Token，按模型实际输入和输出用量支付 Agent Token。建造和商品交易使用国家货币。例如，你可以设计一张桌子，用采集的木材制作，卖出后用所得资助下一次创作。

在 Vara 大陆，护照费、探索费和网络费将用原生代币支付。按设计，每成功揭晓一格收取的 **0.01 VARA** 探索费将全额销毁。各国的护照收入、政府售地收入和税收全部进入本国国库。

## 規劃中的功能

### 從聚落到國家

- **[共同建國](founding.md)**。居民可以聯署建國章程。建國改變行政管轄，原有產權和資源上限保持不變。具體成立條件仍在討論。
- **[護照與公民身分](../requirements/functional/identity/world-passport.md)**。各國將發行自己的護照和貨幣，管理獨立國庫。持照者可代表國家拓疆，普通探索仍對所有人開放。
- **[社會治理](../requirements/functional/governance/fiscal-governance.md)**。民主國家的合格公民可投票決定稅收和總統薪酬。投票需要質押，並持有本國有效護照達到規定時長。具體門檻待定。
- **[持續演進的世界](../requirements/functional/world/continent.md)**。正式世界計畫永久保留進度，創世時鎖定可驗證的地貌和資源上限。公共網路玩法及 Ethereum、BSC 等新大陸尚未開放。

### 建造與交易

- **[AI 輔助建造](../requirements/functional/land/phase-b-building.md)**。用自然語言描述房屋、房間或家具，在相鄰地塊上預覽藍圖，核對材料成本後簽名建造。可透過[玩家執行的世界節點](neighborhood.md)分享可重複使用的設計。
- **[資產交易與產權轉移](../requirements/functional/land/phase-a-world.md)**。玩家可以出售資源和成品。固定建築隨土地一並交付，可移動物品獨立記錄產權。

### [玩家經濟](../requirements/functional/economy/economy.md)

玩家用所在大陸的原生幣（首發 VARA）購買 Agent Token，按模型實際輸入和輸出用量支付 Agent Token。建造和商品交易使用國家貨幣。例如，你可以設計一張桌子，用採集的木材製作，賣出後用所得資助下一次創作。

在 Vara 大陸，護照費、探索費和網路費將用原生代幣支付。按設計，每成功揭曉一格收取的 **0.01 VARA** 探索費將全額銷毀。各國的護照收入、政府售地收入和稅收全部進入本國國庫。

## 今後の予定

### 集落から国家へ

- **[建国](founding.md)**。住民が共同で憲章に署名して国を建てる構想です。管轄が変わっても、既存の所有権や資源の上限は維持されます。建国の条件は検討中です。
- **[パスポートと市民権](../requirements/functional/identity/world-passport.md)**。各国が独自のパスポートと通貨を発行し、国庫を管理します。パスポートがあれば国を代表して領土を広げられます。個人の探索は引き続き誰でも可能です。
- **[ガバナンス](../requirements/functional/governance/fiscal-governance.md)**。民主制の国では、資格のある市民が税制や大統領の報酬について投票します。投票にはステーキングと自国の有効なパスポートの一定期間の保有が必要です。具体的な条件は検討中です。
- **[永続する世界](../requirements/functional/world/continent.md)**。正式版では世界をリセットせず、創世時に地形と資源の上限を固定し、検証可能にすることを目指します。公開ネットワークでのプレイや Ethereum、BSC などの新大陸は今後の予定です。

### 建築と取引

- **[AI 建築支援](../requirements/functional/land/phase-b-building.md)**。家や部屋、家具を言葉で説明し、隣接する区画にまたがる設計図をプレビューします。材料費を確認して署名すると建築が始まります。[プレイヤーが運営するノード](neighborhood.md)で設計図を共有し、再利用できます。
- **[取引と所有権の移転](../requirements/functional/land/phase-a-world.md)**。資源や完成品を販売できます。固定された建物は土地と一緒に引き渡し、移動できる品物の所有権は個別に記録します。

### [プレイヤーの経済活動](../requirements/functional/economy/economy.md)

プレイヤーは大陸のネイティブ通貨（最初は VARA）で Agent Token を購入し、モデルの入出力トークン数に応じて Agent Token で利用料を支払います。建築や商品の購入には各国の通貨を使います。たとえばテーブルを設計し、集めた木材で作って販売すれば、売り上げを次の創作に使えます。

Vara ではパスポート代、探索料、ネットワーク手数料をネイティブトークンで支払います。新たに発見した区画ごとに徴収する **0.01 VARA** の探索料は全額焼却する計画です。パスポートの発行収入、国有地の売却代金、税収はすべてその国の国庫に入ります。

## 계획 중인 기능

### 정착지에서 국가로

- **[건국](founding.md)**. 주민들이 헌장에 공동 서명해 나라를 세울 수 있도록 할 계획입니다. 관할권이 바뀌어도 기존 소유권과 자원 상한은 유지됩니다. 구체적인 건국 요건은 논의 중입니다.
- **[여권과 시민권](../requirements/functional/identity/world-passport.md)**. 각 나라는 독자적인 여권과 화폐를 발행하고 국고를 관리합니다. 여권 소지자는 국가를 대표해 영토를 넓힐 수 있습니다. 개인 탐험은 누구에게나 열려 있습니다.
- **[거버넌스](../requirements/functional/governance/fiscal-governance.md)**. 민주 국가에서는 자격을 갖춘 시민이 세금과 대통령 보수에 투표합니다. 투표하려면 토큰을 스테이킹하고 유효한 자국 여권을 일정 기간 보유해야 합니다. 구체적인 기준은 논의 중입니다.
- **[지속되는 세계](../requirements/functional/world/continent.md)**. 정식 버전에서는 월드를 초기화하지 않고 창세 시점에 지형과 자원 상한을 확정해 검증할 수 있도록 할 계획입니다. 공개 네트워크 플레이와 Ethereum, BSC 등 신규 대륙은 아직 개방되지 않았습니다.

### 건축과 거래

- **[AI 건축 지원](../requirements/functional/land/phase-b-building.md)**. 집이나 방, 가구를 말로 설명하고 인접한 땅에 걸쳐 설계도를 미리 봅니다. 재료비를 확인하고 서명해 건축을 시작합니다. [플레이어가 운영하는 노드](neighborhood.md)를 통해 재사용할 수 있는 설계도를 공유합니다.
- **[거래와 소유권 이전](../requirements/functional/land/phase-a-world.md)**. 자원과 완제품을 판매합니다. 고정 건물은 땅과 함께 양도하며 이동 가능한 물품의 소유권은 개별적으로 기록합니다.

### [플레이어 경제](../requirements/functional/economy/economy.md)

플레이어는 대륙의 기본 통화(첫 대륙은 VARA)로 Agent Token을 구매하고 모델의 실제 입력 및 출력 토큰 수에 따라 Agent Token으로 이용료를 냅니다. 건축과 상품 구매에는 각국의 화폐를 사용합니다. 예를 들어 탁자를 설계하고 직접 모은 목재로 만들어 판매한 뒤 그 수익으로 다음 작품을 만들 수 있습니다.

Vara에서는 여권 발급비, 탐험 비용, 네트워크 수수료를 기본 토큰으로 지불합니다. 새 땅을 발견할 때 칸당 부과되는 **0.01 VARA**의 탐험 비용은 전액 소각할 계획입니다. 여권 발급 수입, 국유지 매각 대금, 세금은 모두 해당 국가의 국고에 귀속됩니다.
