# Finance Backend API

A backend finance tracking API built using Node.js and Express for managing income, expenses, and dashboard summaries.

## Features

- Create income and expense records
- Fetch all financial records
- Delete records
- Dashboard summary with balance calculation
- RESTful API structure

## Tech Stack

- Node.js
- Express.js
- JavaScript

## Installation

bash id="v1f8zc" npm install npm start 

Server runs on:
text id="a9w2lp" http://localhost:8000 

## API Endpoints

### Create Record

POST /records

Example Body:

json id="n7d4km" { "amount": 2000, "type": "income", "category": "salary", "notes": "monthly" } 

### Get Records

GET /records

### Delete Record

DELETE /records/:id

### Dashboard Summary

GET /dashboard/summary

Example Response:

json id="q3m8vt" { "totalIncome": 2000, "totalExpense": 0, "balance": 2000 } 

## Future Improvements

- JWT authentication
- MongoDB integration
- User accounts
- Expense analytics charts
- Monthly reports
- Export to PDF/Excel
