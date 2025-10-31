# 💸 Expenzo — Smart Expense Tracker  
**Built by Gaurish Todi (23BCI0262)**  

> A full-stack **DBMS-based Expense Tracking System** integrating **MySQL**, **Prisma ORM**, **Next.js 15**, **React**, and **Firebase Authentication**.  
> Expenzo demonstrates practical **Database Management System (DBMS)** principles such as schema design, indexing, normalization, and referential integrity — implemented in a real-world web application.

---

## 🚀 Tech Stack

| Layer | Technologies Used |
|-------|--------------------|
| **Frontend** | React, Next.js 15, TailwindCSS |
| **Backend** | Next.js API Routes, Prisma ORM |
| **Database** | MySQL (Relational Model) |
| **Authentication** | Firebase Authentication |
| **Visualization** | Recharts (Pie Charts, Dashboard Graphs) |
| **Styling & UI** | TailwindCSS + Animations |
| **Hosting** | Local MySQL Console / Connected Environment |

---

## 🧩 Database Design (DBMS Focused)
## 🧭 Database Schema (ER Diagram)

The following Mermaid diagram visualizes the relationships between the tables in **Expenzo**’s MySQL database.



    USER {
        INT user_id PK
        STRING firebase_uid UNIQUE
        STRING name
        STRING email UNIQUE
    }

    CATEGORY {
        INT category_id PK
        STRING category_name UNIQUE
    }

    TRANSACTION {
        INT transaction_id PK
        INT user_id FK
        INT category_id FK
        STRING title
        DECIMAL amount
        DATE date
        STRING notes
    }

    USER ||--o{ TRANSACTION : creates
    CATEGORY ||--o{ TRANSACTION : categorizes

