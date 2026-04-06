# Finance Backend API

## Setup

1. Install dependencies
npm install

2. Start server
npm start

Server runs on:
http://localhost:8000

---

## APIs

### 1. Create Record
POST /records

Body:
{
"amount": 2000,
"type": "income",
"category": "salary",
"notes": "monthly"
}

---

### 2. Get Records
GET /records

---

### 3. Delete Record
DELETE /records/:id

---

### 4. Dashboard Summary
GET /dashboard/summary

Response:
{
"totalIncome": 2000,
"totalExpense": 0,
"balance": 2000
}