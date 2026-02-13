# Vet Consultation Spec

## Purpose
Online text/video consultation platform bridging users with professional vets.

## Requirements

### Requirement: 兽医列表展示
系统 SHALL 展示入驻的合作兽医/宠物医院列表，包括资质、评价和在线状态。

#### Scenario: 筛选兽医
- **WHEN** 用户筛选“猫科专家”且“在线”
- **THEN** 列表仅显示符合条件的医生

### Requirement: 发起咨询
系统 SHALL 支持用户向在线医生发起图文或视频咨询请求。

#### Scenario: 发起图文咨询
- **WHEN** 用户点击“立即咨询”并支付（如适用）
- **THEN** 进入聊天界面，系统自动发送宠物档案卡片
