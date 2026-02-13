# AI Symptom Check Spec

## Purpose
Intelligent symptom self-check engine using decision trees and future image recognition.

## Requirements

### Requirement: 症状自查启动
系统 SHALL 允许用户通过选择身体部位或常见症状标签启动自查流程。

#### Scenario: 选择症状
- **WHEN** 用户点击“呕吐”图标
- **THEN** 系统进入呕吐相关的问诊决策树

### Requirement: 决策树问答
系统 SHALL 根据用户的回答动态展示下一问题，直至达到叶节点。

#### Scenario: 回答问题
- **WHEN** 用户对于“是否带血”选择“是”
- **THEN** 系统记录症状特征并跳转到紧急程度评估节点

### Requirement: 诊断报告生成
系统 SHALL 根据问答结果生成概率性诊断报告及建议。

#### Scenario: 查看结果
- **WHEN** 问答流程结束
- **THEN** 系统显示“疑似细小病毒感染（高风险），建议立即就医”
