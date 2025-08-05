# 🛒 MERN Stack Full CRUD Application

A professional-level full-stack MERN application with:

- ✅ Product CRUD using **MongoDB**
- ✅ User auth using **MySQL**
- ✅ Orders API (linked with users + products)
- ✅ Public API integration (Currency exchange)

---

# ScreenShots

<img width="1920" height="1780" alt="FireShot Capture 048 - Vite + React -  localhost" src="https://github.com/user-attachments/assets/e60822c3-63c0-4384-99e8-9bffa8c586ea" />

<img width="1920" height="1518" alt="FireShot Capture 049 - Vite + React -  localhost" src="https://github.com/user-attachments/assets/7706fd5e-d78a-41a9-ad92-7bef4b2de277" />

## 🔧 Tech Stack

| Layer     | Tech                                         |
|-----------|----------------------------------------------|
| Frontend  | React, Redux, Tailwind CSS, Axios            |
| Backend   | Node.js, Express.js                          |
| Database  | MongoDB (Products, Orders), MySQL (Users)    |   
| Public API|[FrankfurterAPI](https://api.frankfurter.app) |

---

## 📁 Project Structure
 
<pre> mern-crud-app/ ├── backend/ │ ├── config/ # DB configs (MongoDB + MySQL) │ ├── controllers/ # Auth, Product, Order logic │ ├── models/ # Mongoose models │ ├── routes/ # Express routes │ ├── tests/ # Jest + Supertest backend tests │ └── server.js # Main Express server │ ├── frontend/ │ ├── public/ # Static files │ └── src/ │ ├── api/ # Axios/fetch utilities │ ├── components/ # QuoteCard, ExchangeRateCard │ ├── pages/ # ProductList, ProductForm │ ├── redux/ # Redux store & slice │ └── App.js # Root app │ ├── .gitignore ├── README.md </pre>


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
