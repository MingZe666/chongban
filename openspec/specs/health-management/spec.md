# Health Management Spec

## Purpose
Comprehensive health tracking including records, vaccine/deworming reminders, and medication management.

## Requirements

### Requirement: 疫苗提醒
系统 SHALL 允许用户设置疫苗接种计划，并在到期前推送通知。

#### Scenario: 设置疫苗计划
- **WHEN** 用户选择疫苗种类和上次接种时间
- **THEN** 系统自动计算下次接种日期并创建提醒任务

#### Scenario: 接收提醒
- **WHEN** 到达设定提醒时间（如提前3天）
- **THEN** 用户手机收到推送通知

### Requirement: 驱虫提醒
系统 SHALL 允许用户记录体内外驱虫时间，并按周期提醒。

#### Scenario: 记录驱虫
- **WHEN** 用户记录今日已进行体外驱虫
- **THEN** 系统更新下次驱虫推荐日期（如30天后）

### Requirement: 用药管理
系统 SHALL 支持用户扫描药盒或手动输入药品信息，并设置服药闹钟。

#### Scenario: 添加用药提醒
- **WHEN** 用户输入药品名称、服用频率和天数
- **THEN** 系统生成每日服药日程

### Requirement: 生理异常记录
系统 SHALL 提供可视化的排泄物与呕吐物记录功能，支持图片上传与特征选择（颜色/形态）。

#### Scenario: 记录软便
- **WHEN** 用户记录排便并选择“布里斯托评分6级（糊状）”
- **THEN** 系统记录该数据并提示“可能存在肠胃不适”

### Requirement: 电子病历归档
系统 SHALL 允许用户上传并分类存储医疗文档（化验单、处方、影像）。

#### Scenario: 上传血常规单
- **WHEN** 用户拍摄血常规化验单并上传
- **THEN** 系统OCR识别关键指标（如白细胞）并归档至“医疗影像”库

### Requirement: 就医报告导出
系统 SHALL 能根据选定时间段，聚合体重、饮食、症状记录生成PDF报告。

#### Scenario: 生成报告
- **WHEN** 用户点击“导出最近30天健康简报”
- **THEN** 系统生成包含曲线图与异常记录列表的可分享PDF文件
