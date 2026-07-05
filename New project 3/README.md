# 高考英语个性化诊断与靶向训练系统 MVP

本项目是一个本地运行的高考英语诊断与靶向训练 MVP，面向高中英语老师管理学生、题库、薄弱点画像、自动组题和训练结果。

## 功能

- 老师登录
- 学生管理
- 题库管理
- 双向细目表
- 学生薄弱点记录
- 规则自动组题
- 训练包导出和打印
- 训练结果记录

## 本地运行

```bash
npm run dev
```

默认访问：

```text
http://localhost:3000
```

默认账号：

```text
teacher / teacher123
```

## 说明

本项目使用 Node.js 内置 SQLite 能力，需要支持 `node --experimental-sqlite` 的 Node 版本。本地数据库文件位于 `data/app.db`，默认不会上传到 GitHub。
