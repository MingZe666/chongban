# Smart Feeding Spec

## Purpose
Personalized feeding plans, intelligent feeding alarms, calorie calculation, and dietary records.

## Requirements

### Requirement: 卡路里计算 (DER)
系统 SHALL 根据宠物档案（品种、年龄、体重、绝育状态、活动量）自动计算每日能量需求(DER)。

#### Scenario: 自动计算
- **WHEN** 用户更新宠物的体重或活动量
- **THEN** 系统更新每日推荐摄入卡路里数值

### Requirement: 喂食计划推荐
系统 SHALL 提供“商业宠粮”与“自制鲜粮”两种分类的喂食计划推荐功能。

#### Scenario: 商业宠粮推荐
- **WHEN** 用户选择“商业宠粮”模式及特定品牌（如某品牌狗粮）
- **THEN** 系统根据宠粮热量密度推荐每日喂食总克数

#### Scenario: 自制鲜粮配置
- **WHEN** 用户选择“自制鲜粮”模式并挑选红肉、白肉、蔬菜等食材
- **THEN** 系统根据每日能量需求(DER)生成组合菜单，并标注每种食材的建议克重

### Requirement: 饮食记录
系统 SHALL 允许用户拍照或手动输入记录每日实际喂食情况。

#### Scenario: 记录一餐
- **WHEN** 用户输入“罐头 85g”
- **THEN** 系统扣除相应热量并更新今日剩余配额

### Requirement: 零食配额管理
系统 SHALL 独立计算主粮与零食的热量配比，并限制零食摄入量（通常不超过总热量的10%）。

#### Scenario: 零食超标提醒
- **WHEN** 用户记录今日第二根肉条
- **THEN** 系统提示“零食热量占比已超 10%，建议减少晚餐主粮”

### Requirement: 食物条码扫描
系统 SHALL 支持扫描商业宠粮条形码，自动获取品牌、热量及营养成分信息。

#### Scenario: 扫码记录
- **WHEN** 用户扫描狗粮包装袋条码
- **THEN** 系统自动填充“品牌X 成犬粮”及“365kcal/100g”数据

### Requirement: 饮水监测
系统 SHALL 提供饮水打卡功能，或支持根据湿粮含水量自动估算摄入水分。

#### Scenario: 记录饮水
- **WHEN** 用户记录“清洗水碗并加满 500ml”
- **THEN** 系统结合之前记录的湿粮水分，更新今日总饮水量

### Requirement: 过敏源预警
系统 SHALL 允许用户设定宠物过敏食材，并在喂食计划或扫描食品包含该成分时发出警告。

#### Scenario: 过敏提示
- **WHEN** 用户扫描含有“鸡肉粉”的零食，且宠物档案标记“鸡肉过敏”
- **THEN** App 弹出红色高危警告“含致敏成分：鸡肉”
