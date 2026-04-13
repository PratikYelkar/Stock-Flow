# StockFlow - Inventory Management System

<div align="center"><div> <img src="https://img.shields.io/badge/-Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" /> 
<img src="https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" /> 
<img src="https://img.shields.io/badge/-TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss" /> 
<img src="https://img.shields.io/badge/-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" /> 
<img src="https://img.shields.io/badge/-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" /> 
<img src="https://img.shields.io/badge/-Stack Auth-FF6B6B?style=for-the-badge" /> 
<img src="https://img.shields.io/badge/-Lucide Icons-FD4D4D?style=for-the-badge" /> 
</div> <h3 align="center"> A Full-Stack Inventory & Stock Management System with Authentication, Dashboard Analytics, and Real-Time Stock Updates </h3> </div>

## 📋 Table of Contents

1. [Introduction](#-introduction)
2. [Tech Stack](#-tech-stack)
3. [Features](#-features)
4. [Quick Start](#-quick-start)
5. [How to Test](#-test)
---

## 🚀 Introduction

StockFlow is a modern full-stack Inventory Management System built using Next.js 15, Prisma, and MySQL.

It helps businesses efficiently manage products, track stock levels, monitor inventory value, and generate reports — all through a clean and responsive UI.

This project is ideal for learning full-stack development, server actions, authentication, and database management in real-world applications.

## ⚙️ Tech Stack

- **Next.js 15** – App Router & Server Actions
- **React 19** – Component-based UI
- **TailwindCSS** – Modern styling
- **Stack Auth** – Authentication system
- **Prisma ORM** – Database management
- **MYSQL** – Relational database
- **Lucide Icons** – UI icons
- **TypeScript** – Type safety

---

## ⚡️ Features

- 🔐 **Authentication** - Secure login & signup using Stack Auth
- 📊 **Dashboard Analytics** - Real-time inventory insights and analytics
- 📦 **Product Management** - Add, edit, delete, and view products
- 🔍 **Search & Pagination** – Fast product searching
- 📄 **Stock Management** - Stock In / Stock Out with auto updates
- ⚠️ **Low Stock Alerts** - Automatic alerts for low inventory
- 💰 **Inventory Value Tracking** - Monitor total stock value
- 📈 **Visual Analytics** - Interactive charts showing inventory trends
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Clean interface with Tailwind CSS
- 🚀 **Server Actions** - Form handling with Next.js Server Actions
- 🔄 **Real-time Updates** - Instant UI updates after data changes

---

## 👌 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)
- [MYSQL Database](https://www.mysql.org/)

### Clone and Run

```bash
git clone <your-repo-url>
cd Stock-Management-App
npm install
```

### Environment Setup

1. Create a `.env` file in the root directory:

```env
DATABASE_URL="mysql://<your_dir>:@localhost:3306/stock_management"
NEXT_PUBLIC_STACK_PROJECT_ID="your_project_id"
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY="your_publishable_key"
STACK_SECRET_SERVER_KEY="your_secret_key"
```

2. Set up your database:

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed sample data (optional)
npx tsx prisma/seed.ts
```

3. Run the Application:

```bash
npm run dev
```

App will run at: [http://localhost:3000]

---

🧪 How to Test

- 🔐 Go to /sign-in and create a new account
- ➕ Add products from the /add-product page
- 🔄 Perform Stock In and Stock Out operations from the Inventory page
- 📊 Check the Dashboard for analytics and insights
- 📄 Visit the Reports page to view inventory details
- ✏️ Edit existing products as needed
- ❌ Delete products to test full CRUD functionality
---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Inventory Page
![Inventory](screenshots/inventory.png)

### Add Product
![Add Product](screenshots/add-product.png)

### Edit Product
![Edit Product](screenshots/edit-product.png)

### Reports Page
![Reports](screenshots/reports.png)


## 📝 License

## This project is open-source and available under the MIT License.
