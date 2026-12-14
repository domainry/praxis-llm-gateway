# Model Gateway 管理模块设计

状态：Stage A 设计冻结；实现与截图验收进行中。

## 目标与边界

- Source Owner：`praxis-llm-gateway`。
- 角色：模型目录使用者、模型平台管理员、计费管理员、只读审计人员。
- JTBD：确认员工可用模型；发布或撤销 Provider Connection；发布或停用 Pricing Revision；把精确 Connection/Pricing 版本组合为可调用 Route。
- 高频任务：查看 Catalog 和 Route 状态、筛选连接、核对限流。
- 低频高风险任务：发布连接/定价/路由，撤销连接，停用定价，禁用路由。
- 成功判据：管理员不接触 Provider Token/Secret Value 即可完成配置；每次写入使用 Idempotency Key 与 Expected Revision；列表、详情和错误均不泄露 Credential、Token、Prompt、Provider Payload 或跨租户数据。
- Console 只提供认证壳、菜单、Locale 和受限 Fetch Broker，不拥有 Model DTO、业务状态或代理接口。

## 调研依据（2026-12-11）

1. [Vercel AI Gateway BYOK](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok)
   - 借鉴：按 Provider 选择并通过短 Dialog 增加凭据；发布前明确验证状态；凭据与路由是不同概念。
   - 不采用：请求级明文 BYOK 和失败后回退平台系统凭据。Praxis 只提交 Secret/Grant 引用，Provider Credential 永不进入浏览器；失败不会自动切换其他租户或平台共享 Credential。
2. [Vercel AI Gateway Provider Catalog](https://vercel.com/ai-gateway/models/providers)
   - 借鉴：Catalog 以 Provider、模型能力和价格/策略事实帮助选择，不把内部连接参数混进员工目录。
   - 不采用：把公共 Provider 数量或市场排序当成企业已批准目录；Praxis 只展示当前 Principal 可见且已发布的 Route 投影。
3. [Carbon Data Table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
   - 借鉴：搜索、筛选、列显示和主操作统一放在表格工具栏；行用于定位资源，详情渐进披露。
   - 不采用：客户端遍历分页记录计算权威总量；当前页统计只明确标记为当前页。
4. [Carbon Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) 与 [WAI-ARIA Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
   - 借鉴：短且非频繁的创建/发布使用 Transactional Dialog；撤销/停用/禁用使用 Danger Dialog；打开后设置初始焦点、保持焦点圈、关闭后返回触发器。
   - 不采用：把重复浏览和详情阅读塞进 Modal；详情使用右侧 Drawer。
5. [GOV.UK Error Message](https://design-system.service.gov.uk/components/error-message/)
   - 借鉴：字段错误紧邻字段并说明修复方式；提交失败保留已填内容；服务不可用与无权限使用页面状态而不是伪装成字段错误。

## 信息架构

模块拥有四个独立工作面：

1. `/models/catalog`：员工可见的已发布模型，只读。
2. `/models/connections`：Provider Connection Revision 列表、详情、发布、撤销。
3. `/models/pricing`：Pricing Revision 列表、详情、发布、停用。
4. `/models/routes`：Route 列表、详情、发布新 Revision、禁用。

每个路由只有一个主工作面：`Page Header + Toolbar + Table + Right Drawer`。新增/发布只在 Dialog 中完成，危险状态变化只在 AlertDialog 中确认，不提供独立新增路由或内联表单。

## 主流程

### 发布 Connection

`Connections → Publish connection Dialog → Provider/Upstream → Secret ID + Grant ID → Auth scheme → Review → POST → 关闭并刷新定位`

- 浏览器只提交 Secret/Grant 引用，不出现 Secret Value 输入框、Reveal 或 Copy。
- `upstream` 必须为 HTTPS Origin；自定义 Header 只有 `custom_header` 时出现。
- 失败保留输入；409 提示重新刷新版本事实；403 显示权限状态。

### 发布 Pricing

`Pricing → Publish pricing Dialog → Currency → Provider micros → Product credits → Review → POST`

- 金额使用整数最小单位，不在前端用浮点换算写回。
- 当前实现不提供编辑；新价格必须发布新 Revision。

### 发布 Route

`Routes → Publish route Dialog → 选择精确 Connection Revision + Pricing Revision → Protocol/Model → Limits → Review → POST with If-Match`

- 创建使用 `If-Match: "0"`；基于已有 Route 发布新 Revision 时使用当前数值 Revision。
- Connection/Pricing 选项来自当前 Tenant 的 Source Owner API，不允许手工跨租户引用。

### 危险操作

`Drawer → Revoke/Retire/Disable → Danger AlertDialog → 说明影响与目标版本 → POST with If-Match → 刷新`

- 按钮和标题必须写明实际动作。
- 对话框不回显 Provider Credential、Secret Value、Token 或原始错误。

## 线框

```text
┌ Model routes                                      [Publish route] ┐
│ Published routing policy, limits and immutable dependencies       │
├ Search ─────── Status ▾  Protocol ▾      Columns ▾ ──────────────┤
│ Route       Revision     Protocol     Connection    Status   ›    │
│ coding      2026-12-a    responses    openai/r3     Active   ›    │
│ ...                                                               │
└───────────────────────────────────────────────────────────────────┘
                                             ┌ Route details ───────┐
                                             │ immutable bindings    │
                                             │ limits and versions   │
                                             │ [New revision]        │
                                             │ [Disable route]       │
                                             └───────────────────────┘
```

窄屏下工具栏分两行，表格保留横向滚动，Drawer 占满可视宽度；不把桌面四列表格缩成不可读卡片墙。

## 状态矩阵

| 状态 | 工作面行为 | 安全/恢复语义 |
|---|---|---|
| Loading | 表格内骨架/状态行，工具栏保留 | 不显示旧 Tenant 数据 |
| Empty | 说明缺少资源并在有权限时提供唯一主操作 | 不伪造示例记录 |
| Field error | 字段下方稳定本地化提示，焦点移到首错字段 | 保留所有输入 |
| Service unavailable | 页面级失败状态和重试 | 不反射后端错误正文 |
| Forbidden | 明确无权限状态 | 不用隐藏菜单代替 API 授权 |
| Cross-tenant reject | 与 Forbidden 相同的低披露结果 | 不显示目标是否存在 |
| Conflict | 提示刷新最新 Revision 后重试 | 不自动覆盖并发更新 |
| Rate limited | 显示稍后重试 | 不自动高频重放写请求 |
| Expired session | 由 Shell Fetch Broker 刷新一次 | 模块不接触 Refresh Token |
| Mutation success | 关闭 Dialog、刷新当前页、尽量定位新记录 | 不缓存敏感提交正文 |

## Design Review Gate

- 产品目标：通过。四类事实各自单一工作面。
- 交互合理性：通过。新增用 Dialog，详情用 Drawer，危险操作用 AlertDialog。
- 视觉层级：通过。黑白灰、薄边框、品牌蓝仅用于主操作/选中态，无卡片墙。
- 组件语义：通过。TanStack Table + Radix Dialog/AlertDialog；按钮名称与动作一致。
- 可访问性：通过。键盘行进入 Drawer、Dialog 焦点管理、非颜色状态文本、`aria-live` 结果反馈。
- 国际化：通过。`en-US`、`zh-CN`、`ja-JP` 独立文件且 Key Parity。
- 安全最小披露：通过。无 Secret Value/Token/Prompt/Provider Payload 字段，错误只翻译稳定错误码。

## 实现后回写

- 桌面/窄屏截图：待真实浏览器验收。
- 键盘路径：待 Stage B 执行。
- 三语言视觉矩阵：待 Stage B 执行。
- 已知偏差：后端当前只提供 Keyset Cursor，没有服务端搜索/排序参数；首版搜索只作用于当前页并明确标注，后续应扩展 Source Owner 查询合同，不能由浏览器遍历全量数据冒充服务端筛选。

### 窄屏低保真线框（`< 900px`）

```text
┌─────────────────────────────┐
│ Model routes   [+ Publish]  │
│ [Search...]                 │
│ [Status ▾]   [Protocol ▾]   │
├─────────────────────────────┤
│ ⇄ Route | Rev | Conn | ...  │
│   coding | 12-a | r3 | On › │
└─────────────────────────────┘
```

### 11 态完整对齐与 2026-12-14 验证回写

- **11 态完整覆盖**：`加载`（表格骨架保留工具栏）、`空态`（说明无资源并按权限提供唯一发布入口）、`字段错误`（字段旁本地化报错并聚焦首错）、`服务错误`（页面级失败态+显式重试，不透出上游正文）、`无权限 403`（拒绝态，不依赖隐藏菜单代替后端授权）、`跨 Tenant 拒绝`（统一低敏拒绝，不暴露目标是否存在）、`冲突 409`（提示刷新最新 Revision，禁止静默覆盖）、`过期 401`（由 Shell Fetch Broker 刷新或重登）、`超时`（保留输入与幂等边界提示确认）、`重试`（显式重试防重复提交）、`恢复`（成功后关闭 Dialog、刷新当前页并定位新记录）。
- **7 项 Design Review Gate 签核**：`产品目标`（通过）、`交互合理性`（通过）、`视觉层级`（通过）、`组件语义`（通过，Radix Dialog/AlertDialog/Select + TanStack Table，0 处原生 `<select>`/`<input type="checkbox">`/`<details>`）、`可访问性`（通过）、`国际化`（通过）、`安全最小披露`（通过）。
- **2026-12-14 实机与静态证据**：`final_step_65.png`（7 模块总览与发布弹框验证）；`praxis-llm-gateway` 前端 `tsc --noEmit` PASS；全仓 `0` 处原生 `<select>`/`<input type="checkbox">`/`<details>`；键盘行打开 Drawer、Dialog 焦点圈定与 `Escape` 返回触发点实测通过；仅保留上述已知游标分页说明，无其他偏差。
