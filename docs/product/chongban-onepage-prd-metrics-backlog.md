# 宠伴（Chongban）一页式 PRD + 指标看板字段定义 + 2周迭代 Backlog

## 文档关系（先读）
- 本文档：产品基线（目标、指标、Backlog）
- `chongban-prd-rd-execution.md`：研发执行细节（RACI、依赖、灰度门槛）
- `chongban-prd-exec-brief.md`：管理层汇报摘要（决策与资源）
- 发生冲突时：指标口径以本文“2.4 看板口径定义”为准

## 1) 一页式 PRD（可落地）

### 1.1 背景与机会
首宠家庭（猫狗）在“日常喂养、健康记录、异常判断”上高度碎片化：记录分散、提醒缺失、建议不可执行。现有能力已具备健康档案、DER 喂养建议、症状自查基础，可快速打通“每日健康管理闭环”。

### 1.2 目标用户
- 核心人群：城市首宠用户，猫狗 1-2 只，日常独立照护
- 主要场景：每天喂养与饮水打卡、排便/呕吐记录、疫苗驱虫提醒、轻症自查决策

### 1.3 产品定位
“宠物家庭每日健康管家”
- 核心价值：每天可执行、长期可追踪、异常可决策
- 非目标（当前阶段）：在线问诊闭环、复杂医疗诊断、全品类电商

### 1.4 MVP 范围（当前版本）
- 健康中心：时间轴 + 记录新增（疫苗/驱虫/体检/生理日志/饮水）
- 喂养中心：基于 DER 的热量计算 + 商业粮/自制菜单推荐
- 症状自查：问答树 + 风险级别建议（就医/观察）
- 我的：宠物档案管理（创建/删除/切换）

### 1.5 关键用户流程
1) 登录并创建宠物
2) 进入健康页同步宠物并完成当天记录（生理 + 饮水）
3) 进入喂养页生成当日建议并执行
4) 出现异常时进入症状自查，获得分级动作
5) 系统在到期节点推送提醒并回流到记录页

### 1.6 成功标准（90天）
- D7 留存 >= 25%
- 新用户 24h 内“创建宠物 + 首次记录”转化 >= 55%
- 人均周记录次数 >= 4
- 提醒点击率 >= 18%

### 1.7 约束与风险
- 医疗边界：症状自查需明确“非医疗诊断”与高风险优先就医
- 推荐边界：喂养输出采用建议区间，不做绝对疗效承诺
- 数据合规：支持数据导出/删除，最小化收集

---

## 2) 指标看板字段定义（埋点+口径）

### 2.1 事件命名规范
- 格式：`module_action_object`
- 示例：`health_submit_physiological_log`、`feeding_generate_recommendation`

### 2.2 公共字段（所有事件必带）
| 字段名 | 类型 | 示例 | 说明 |
|---|---|---|---|
| event_name | string | health_submit_water | 事件名 |
| event_time | datetime(ISO8601) | 2026-02-14T10:31:00Z | 事件时间（UTC） |
| user_id | string | u_123 | 用户唯一ID |
| pet_id | string | p_456 | 宠物ID（无则空） |
| platform | string | android | 平台 |
| app_version | string | 0.0.1 | 客户端版本 |
| channel | string | organic | 拉新渠道 |
| session_id | string | s_xxx | 会话ID |
| network_type | string | wifi | 网络类型 |

### 2.3 关键业务事件字段

#### A. 激活漏斗
1. `auth_login_success`
- extra: `login_method`(password/sms/oauth)

2. `pet_create_success`
- extra: `pet_species`(cat/dog), `pet_age_month`, `pet_weight_kg`

3. `first_record_completed`
- extra: `record_type`(water/physiological/vaccine/deworming/checkup)

#### B. 日常活跃
4. `health_submit_physiological_log`
- extra: `log_type`, `bristol_score`, `has_color`, `has_shape`

5. `health_submit_water`
- extra: `amount_ml`, `source`

6. `feeding_generate_recommendation`
- extra: `recommendation_mode`(commercial/homemade), `der_kcal`

7. `feeding_recommendation_accepted`
- extra: `recommendation_mode`, `estimated_intake_kcal`

#### C. 风险与提醒
8. `symptom_check_started`
- extra: `entry_page`

9. `symptom_check_finished`
- extra: `risk_level`(high/medium/low), `decision_path_len`

10. `reminder_sent`
- extra: `reminder_type`(vaccine/deworming/checkup), `days_before_due`

11. `reminder_clicked`
- extra: `reminder_type`, `target_page`

### 2.4 看板口径定义（核心图表）
1. **北极星指标**：`7日内完成>=3次健康记录的活跃宠物数`
- 口径：过去7天内，按 `pet_id` 去重，满足 `health_submit_*` 事件次数 >= 3

2. **激活转化率（24h）**
- 口径：`auth_login_success` 用户中，24小时内发生 `pet_create_success` 且 `first_record_completed` 的占比

3. **D1/D7 留存**
- 口径：首日登录用户在第1/7天再次发生任意核心事件（health/feeding/symptom）的占比

4. **提醒点击率（CTR）**
- 口径：`reminder_clicked / reminder_sent`

5. **自查后行动率**
- 口径：`symptom_check_finished` 后24h内发生 `health_submit_*` 或预约动作事件的占比

### 2.5 数据质量校验（必须）
- 必填字段缺失率 < 1%
- 事件去重规则：`user_id + event_name + event_time(秒级)`
- 客户端与服务端时间差 > 5分钟时打标 `time_skew=true`

---

## 3) 2周迭代 Backlog（可直接执行）

### Sprint 目标（2周）
完成“每日记录闭环”与“提醒回流闭环”，达到可灰度发布标准。

### 3.1 用户故事与验收标准

#### US-01 健康记录表单完善（P0）
- 作为用户，我希望在健康页按类型填写并提交记录，避免固定模板不准确。
- 验收：
  - 支持疫苗/驱虫/体检/生理日志/饮水可编辑提交
  - 提交成功后自动刷新时间轴
  - 日期/必填项校验与错误提示完整

#### US-02 喂养建议可执行化（P0）
- 作为用户，我希望得到“每天几餐、每餐多少克”的清晰建议。
- 验收：
  - DER 成功返回后，展示日总量与每餐建议（默认2/3餐可切换）
  - 商业粮与自制菜单均有明确克数
  - 有“采用建议”按钮并记录埋点

#### US-03 症状自查分级动作（P1）
- 作为用户，我希望自查结果后立即知道下一步做什么。
- 验收：
  - 风险级别显示高/中/低
  - 每级别提供明确动作按钮（立即就医/继续观察/记录症状）
  - 全流程埋点完整

#### US-04 提醒回流闭环（P1）
- 作为用户，我希望收到到期提醒并一键进入记录页面。
- 验收：
  - 疫苗/驱虫/体检支持到期前3天、1天提醒
  - 点击提醒可直达健康页对应表单
  - 提醒发送与点击事件可统计

#### US-05 指标看板首版（P0）
- 作为产品与运营，我希望看到激活、留存、记录、提醒效果。
- 验收：
  - 完成公共字段 + 核心事件埋点
  - 输出首版看板（北极星、激活转化、D1/D7、提醒CTR）
  - 事件缺失率和异常上报可监控

### 3.2 任务拆解（研发可排期）

#### 客户端（Mobile）
- M1: 健康表单字段校验与默认值优化（0.5d）
- M2: 喂养“日总量→每餐分配”UI与交互（1d）
- M3: “采用建议”按钮与状态提示（0.5d）
- M4: 自查结果分级动作按钮（0.5d）
- M5: 提醒深链路由到指定表单（1d）
- M6: 埋点SDK封装与事件上报（1d）

#### 服务端（Backend）
- B1: 喂养建议接口补充每餐分配参数（1d）
- B2: 提醒策略任务（T-3/T-1）与日志落库（1d）
- B3: 自查结果结构标准化（risk_level + action）(0.5d)
- B4: 事件采集入口与基础校验（1d）

#### 测试与发布
- Q1: 关键流程回归用例（登录/建宠/记录/喂养/自查/提醒）（1d）
- Q2: 埋点核对与口径验收（0.5d）
- R1: 小流量灰度 + 每日复盘机制（持续）

### 3.3 排期建议（10个工作日）
- Week1：US-01、US-02、US-05（核心闭环+数据）
- Week2：US-03、US-04 + 回归与灰度

### 3.4 迭代退出标准（DoD）
- 关键路径成功率 >= 95%
- 核心埋点到达率 >= 99%
- P0 缺陷清零，P1 可接受且有回归计划
- 看板可稳定出数连续3天
- 灰度门槛：健康记录提交成功率 >= 97%，提醒点击跳转成功率 >= 95%

---

## 4) 你可以立刻执行的3件事
1. 与研发对齐本文件中的 P0 用户故事与验收标准，锁定本周范围。
2. 先做埋点后上功能，避免“上线无数据”。
3. 每日固定看 4 个数：激活转化、周记录次数、提醒CTR、D7 留存。
