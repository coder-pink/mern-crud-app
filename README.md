# 🛒 MERN Stack Full CRUD Application

A professional-level full-stack MERN application with:

- ✅ Product CRUD using **MongoDB**
- ✅ User auth using **MySQL**
- ✅ Orders API (linked with users + products)
- ✅ Public API integration (Currency exchange)

---

## 🔧 Tech Stack

| Layer     | Tech                                         |
|-----------|----------------------------------------------|
| Frontend  | React, Redux, Tailwind CSS, Axios            |
| Backend   | Node.js, Express.js                          |
| Database  | MongoDB (Products, Orders), MySQL (Users)    |   
| Public API|[FrankfurterAPI](https://api.frankfurter.app) |

---

## 📁 Project Structure

mern-crud-app/
├── backend/
│ ├── config/ # DB configs (Mongo + MySQL)
│ ├── controllers/ # Auth, Product, Order logic
│ ├── models/ # Mongoose models
│ ├── routes/ # Express routes
│ └── server.js # Main Express server
│
├── frontend/
│ ├── src/
│ │ ├── api/ # Axios/fetch utilities
│ │ ├── components/ # QuoteCard, ExchangeRateCard
│ │ ├── pages/ # ProductList, ProductForm
│ │ ├── redux/ # Redux store & slice
│ │ └── App.js # Root app
│ └── public/




## 🧪 Features by Section

### ✅ Section 1: CRUD App (Products)
- Create, Read, Update, Delete products.
- React + Redux frontend.
- MongoDB + Express backend.

### ✅ Section 2: MySQL User Auth
- User registration and login using MySQL.
- Password hashing with bcrypt.
- User ID used as foreign key in Orders.

### ✅ Section 3: Order API (MongoDB)
- Create, retrieve, update, delete orders.
- Orders reference `userId` (MySQL) and `productIds` (MongoDB).

### ✅ Section 4: Public API Integration
- Exchange rate (USD → INR) fetched from exchangerate.host
- Displayed in dashboard using React.



### 1. Clone the Repository

```bash
git clone https://github.com/coder-pink/mern-crud-app.git
cd mern-crud-app
cd backend
npm install
npm run dev
```

- MongoDB: mongodb://localhost:27017/mern

- MySQL: Create DB mern_db and set credentials in config/mysql.js

3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```


## API ENDPOINTS

# Auth (MySQL)
- POST /api/auth/register

- POST /api/auth/login

# Products (MongoDB)
- GET /api/products

- POST /api/products

- PUT /api/products/:id

- DELETE /api/products/:id

# Orders (MongoDB + MySQL)
- POST /api/orders

- GET /api/orders/:id

- PUT /api/orders/:id

- DELETE /api/orders/:id