# 宠伴移动端 UI 改造（文件级执行清单 + 2周Sprint）

## 1. 现状与目标

### 现状
- 业务逻辑集中在 `apps/mobile/App.tsx`（页面、状态、请求、样式耦合）
- 已有基础能力：默认宠物、健康记录、喂养推荐、埋点、日志查询/删除
- 技术现状：React Native + TypeScript + 自定义 `request`

### 改造目标（2周）
- 从“单文件页面”升级为“页面容器 + 业务组件 + 通用组件”
- 统一视觉与交互（按钮、输入、卡片、空态、加载态）
- 降低新增功能成本（未来新增页面不再复制样式与请求逻辑）

---

## 2. 建议技术（最小可落地）

### 必选（本期）
- 组件规范层：保留原生 RN 组件 + 自建 UI 基础组件
- 状态管理：`zustand`
- 服务端状态：`@tanstack/react-query`
- 表单：`react-hook-form` + `zod`
- 列表性能：`@shopify/flash-list`

### 可选（下期）
- 动效：`react-native-reanimated`
- 持久化：`react-native-mmkv`

### 安装命令（本期）
```bash
npm install zustand @tanstack/react-query react-hook-form zod @hookform/resolvers @shopify/flash-list
```

---

## 3. 目标目录结构（新增）

```text
apps/mobile/src/
  app/
    providers/
      AppProviders.tsx
  theme/
    tokens.ts
    spacing.ts
    typography.ts
  components/
    ui/
      AppButton.tsx
      AppInput.tsx
      AppCard.tsx
      AppSectionTitle.tsx
      AppEmptyState.tsx
      AppLoading.tsx
    health/
      HealthHeader.tsx
      HealthTabs.tsx
      HealthTimelineList.tsx
      HealthRecordForm.tsx
      HealthLogFilter.tsx
      PhysiologicalLogList.tsx
      WaterLogList.tsx
    feeding/
      FeedingHeader.tsx
      FeedingModeSelector.tsx
      FeedingMealCountSelector.tsx
      FeedingRecommendationCard.tsx
    profile/
      PetCreateForm.tsx
      PetList.tsx
      PetCard.tsx
  features/
    auth/
      hooks/useLogin.ts
    pets/
      api.ts
      store.ts
      hooks/usePets.ts
    health/
      api.ts
      hooks/useHealthProfile.ts
      hooks/useHealthLogs.ts
      hooks/useSubmitHealthRecord.ts
    feeding/
      api.ts
      hooks/useFeedingRecommendation.ts
    analytics/
      track.ts
  screens/
    LoginScreen.tsx
    HealthScreen.tsx
    FeedingScreen.tsx
    ProfileScreen.tsx
  navigation/
    RootTabs.tsx
```

---

## 4. 文件级改造任务（按优先级）

## P0-1：先拆出基础设施（第1-2天）
1. 新增 `src/theme/tokens.ts`
   - 内容：颜色、圆角、间距、阴影、字体层级
   - 验收：`App.tsx` 样式替换至少 30% 为 token 引用

2. 新增 `src/components/ui/AppButton.tsx`、`AppInput.tsx`、`AppCard.tsx`
   - 内容：统一主按钮/危险按钮、输入框、卡片
   - 验收：健康页和我的页主要控件改为基础组件

3. 新增 `src/app/providers/AppProviders.tsx`
   - 内容：`QueryClientProvider`、全局错误提示边界（可先简版）
   - 验收：应用通过 provider 挂载，页面功能不退化

## P0-2：数据层抽离（第3-4天）
4. 新增 `src/features/pets/api.ts` + `hooks/usePets.ts`
   - 从 `App.tsx` 移除宠物列表请求、创建、删除请求
   - 验收：我的页功能与当前一致，默认宠物逻辑保留

5. 新增 `src/features/health/api.ts` + `hooks/useHealthLogs.ts`
   - 从 `App.tsx` 移除健康日志查询、删除、提交逻辑
   - 验收：今天/区间查询、删除功能均可用

6. 新增 `src/features/feeding/api.ts` + `hooks/useFeedingRecommendation.ts`
   - 抽离 DER 和每餐分配请求
   - 验收：喂养推荐和“采用建议”埋点不受影响

## P0-3：页面拆分（第5-7天）
7. 新增 `src/screens/HealthScreen.tsx`
   - 拆出健康页，接收默认宠物状态
   - 验收：健康页从 `App.tsx` 完整迁出，可独立维护

8. 新增 `src/screens/FeedingScreen.tsx`
   - 拆出喂养页，使用 hooks
   - 验收：保留 2/3 餐、模式切换、推荐卡显示

9. 新增 `src/screens/ProfileScreen.tsx`
   - 拆出我的页，保留默认宠物设置
   - 验收：创建/删除/设默认宠物正常

10. 新增 `src/navigation/RootTabs.tsx`
   - `App.tsx` 仅保留登录态切换 + 导航容器
   - 验收：`App.tsx` 缩减到 200 行以内

## P1：表单与体验优化（第8-10天）
11. 引入 `react-hook-form + zod`
   - 用于健康记录、生理日志、区间日期
   - 验收：字段校验统一、错误提示一致

12. 列表替换为 `FlashList`
   - 应用于生理日志、饮水日志
   - 验收：滚动流畅度提升，长列表不卡顿

13. 空态/加载态统一组件
   - 使用 `AppEmptyState` 和 `AppLoading`
   - 验收：所有列表在无数据/加载中表现一致

---

## 5. 2周 Sprint 排期（可直接执行）

### Week 1（架构与核心拆分）
- D1-D2：基础组件 + 主题 token + Providers
- D3-D4：pets/health/feeding API + hooks 抽离
- D5：HealthScreen 拆分并联调

### Week 2（页面收敛与体验打磨）
- D6-D7：FeedingScreen + ProfileScreen + RootTabs
- D8：表单统一校验接入
- D9：FlashList + 统一空态加载态
- D10：回归测试 + lint + 安卓真机验收

---

## 6. DoD（完成定义）
- `App.tsx` 仅负责登录态与导航，不再包含业务实现
- 页面逻辑不直接写 fetch，统一通过 feature hooks
- 关键页面（健康/喂养/我的）UI 使用统一基础组件
- `npm run lint` 通过，安卓联调主路径通过
- UI 改造不回退现有功能（默认宠物、日志区间、删除）

---

## 7. 风险与规避
- 风险：边拆边改导致功能回退
  - 规避：每迁移一个功能就地回归（健康→喂养→我的）
- 风险：状态分散
  - 规避：默认宠物统一放 `features/pets/store.ts`
- 风险：接口波动影响 UI
  - 规避：feature 层做类型收口，页面只消费 ViewModel

---

## 8. 你现在可以立即执行
1. 先安装本期依赖并创建目录骨架。
2. 按 P0-1 到 P0-3 顺序推进，不跳步。
3. 每天结束时检查：`App.tsx` 行数是否持续下降、功能是否全量可用。
