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
## Directory Structure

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

## Scripts

- `npm start` Start the app (reads `PORT` from `.env`)
- `npm run seed` Initialize and seed sample data (MySQL and MongoDB)
- `npm run seed:mysql` Initialize and seed MySQL only
- `npm run seed:mongo` Seed MongoDB only
- `npm run test:users` Run CRUD tests for `/users`
- `npm run test:notes` Run CRUD tests for `/notes`
- `npm run test:api` Run user and note API tests sequentially
- `npm run clean` Clear MySQL `users` table and MongoDB `notes` collection
- `npm run clean:mysql` Clear MySQL `users` table only
- `npm run clean:mongo` Clear MongoDB `notes` collection only
