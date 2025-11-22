---

## 🗄️ **2️⃣ db-integration-demo**

````markdown
# Database Integration Example

Example project showing how to connect Node JS applications to both MySQL and MongoDB.  
It demonstrates environment setup, connection pooling, and simple queries.

## Features

- MySQL and MongoDB integration
- Environment configuration using .env
- CRUD operation examples
- Modular data access layer

## How to Run

```bash
npm install
npm start
Tech Stack
Node JS, Express, MySQL, MongoDB

Created for backend and database integration learning.
```
````
## 目录结构

```text
package.json
.env.example
src/
  index.js
  app.js
  config/
    env.js
    mysql.js
    mongo.js
  data/
    usersMysql.js
    notesMongo.js
  routes/
    users.js
    notes.js
```

## 脚本说明

- `npm start` 启动应用（读取 `.env` 的 `PORT`）
- `npm run seed` 初始化并填充示例数据（MySQL 与 MongoDB）
- `npm run seed:mysql` 仅执行 MySQL 初始化与示例数据
- `npm run seed:mongo` 仅填充 MongoDB 示例数据
- `npm run test:users` 运行 `/users` 接口 CRUD 测试
- `npm run test:notes` 运行 `/notes` 接口 CRUD 测试
- `npm run test:api` 顺序执行用户与笔记接口测试
- `npm run clean` 清理 MySQL `users` 表与 MongoDB `notes` 集合
- `npm run clean:mysql` 仅清理 MySQL `users` 表
- `npm run clean:mongo` 仅清理 MongoDB `notes` 集合
