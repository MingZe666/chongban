## 1. 项目初始化 (Project Initialization)

- [x] 1.1 创建 React Native 移动端项目脚手架 (TypeScript)
- [x] 1.2 创建 NestJS 后端项目脚手架并配置 Docker 环境
- [x] 1.3 配置 PostgreSQL 数据库连接与 TypeORM/Prisma 基础设置

## 2. 核心后端服务 (Core Backend)

- [x] 2.1 实现用户认证模块 (Auth: 注册/登录/JWT)
- [x] 2.2 实现宠物档案 (Pet Profile) CRUD 接口及数据库模型
- [x] 2.3 实现文件上传服务（用于宠物头像/病历照片）

## 3. 健康管理模块开发 (Health Module)

- [x] 3.1 设计健康记录（疫苗、驱虫、体检）数据库表结构
- [x] 3.2 实现疫苗/驱虫提醒的后台调度任务 (Cron/Queue)
- [x] 3.3 开发健康档案 API 接口 (列表、添加、更新)
- [x] 3.4 开发用药提醒功能及推送通知集成
- [x] 3.5 实现生理异常记录 API (排泄/呕吐日志)
- [x] 3.6 开发电子病历归档与 PDF 报告生成服务

## 4. 智能喂养模块开发 (Smart Feeding Module)

- [x] 4.1 建立宠粮数据库与营养标准数据库 (DER公式实现)
- [x] 4.2 开发卡路里计算服务：根据宠物信息计算每日需求
- [x] 4.3 开发喂养计划 API：创建、查询、调整计划
- [x] 4.4 实现饮食记录 API (增删改查及热量统计)
- [x] 4.5 实现条形码扫描与外部食品库 API 对接
- [x] 4.6 实现饮水监测 API
- [x] 4.7 开发过敏源检测与预警逻辑

## 5. AI模块开发 (AI Module Development)

- [x] 5.1 实现决策树引擎 (Decision Tree Engine) 用于症状自查
- [x] 5.2 导入基础症状知识库数据 (JSON/DB Seeding)

## 6. 移动端 UI/UX 实现 (Mobile App Implementation)

- [x] 6.1 实现底部导航栏与基础路由 (React Navigation)
- [x] 6.2 开发“我的”页面与宠物档案编辑页面
- [x] 6.3 开发健康管理首页与时间轴视图
- [x] 6.4 开发喂养计划仪表盘与卡路里统计图表
- [x] 6.5 开发症状自查问答交互界面
- [x] 6.6 开发生理日志与饮水打卡界面
- [x] 6.7 集成相机扫描功能 (条码/OCR)

## 7. 第二阶段：硬件集成 (Phase 2: Hardware Integration)

- [x] 7.1 设计硬件适配层 (Adapter Interface)
- [x] 7.2 对接模拟/第三方云 API (如涂鸦/小米模拟) 实现设备绑定流程
