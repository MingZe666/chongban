# User Pet Profile Spec

## Purpose
Management of user accounts and multi-pet detailed profiles (breed, age, weight curves).

## Requirements

### Requirement: 宠物档案管理
系统 SHALL 允许用户创建并编辑多只宠物的详细资料。

#### Scenario: 创建档案
- **WHEN** 用户首次添加宠物，输入昵称、品种、生日、性别
- **THEN** 系统创建档案并初始化健康曲线

### Requirement: 体重记录与曲线
系统 SHALL 支持记录体重数据并生成历史趋势图表。

#### Scenario: 更新体重
- **WHEN** 用户输入当前体重
- **THEN** 体重曲线图增加新的数据点，并判断是否偏瘦/偏胖
