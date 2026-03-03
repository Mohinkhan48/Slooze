# 🍔 SloozeFood — Full-Stack Food Ordering App

A premium, full-stack food ordering platform with **Role-Based Access Control (RBAC)** and **Relationship-Based Access Control (ReBAC)** built with NestJS, GraphQL, Prisma, and Next.js.

---

## 🚀 Tech Stack

| Layer | Technology |
|:--|:--|
| **Backend** | NestJS, GraphQL, Prisma ORM, SQLite |
| **Frontend** | Next.js 14, Apollo Client, Tailwind CSS |
| **Auth** | Custom JWT-less session via GraphQL + localStorage |
| **Design** | Glassmorphic UI, Framer Motion, Lucide Icons |

---

## 👥 Roles & Permissions

| Role | Browse | Order | Checkout | Cancel Own | Cancel Any | Admin Dashboard |
|:--|:--:|:--:|:--:|:--:|:--:|:--:|
| **MEMBER** | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ |
| **MANAGER** | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| **ADMIN** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## 🔐 Test Credentials

| Role | Email | Password |
|:--|:--|:--|
| Admin | `admin@slooze.com` | `password123` |
| Manager | `manager@slooze.com` | `password123` |
| Member | `member@slooze.com` | `password123` |

---

## ⚙️ Setup & Running

### Prerequisites
- Node.js 18+
- npm

### 1. Clone the repo
```bash
git clone https://github.com/Mohinkhan48/Slooze.git
cd Slooze
```

### 2. Setup Backend
```bash
cd backend

# Create environment file
echo DATABASE_URL="file:./dev.db" > .env

# Install dependencies
npm install

# Push schema & seed database
npx prisma db push
npx prisma db seed

# Start backend (runs on http://localhost:3000)
npm run start:dev
```

### 3. Setup Frontend
Open a new terminal:
```bash
cd frontend

# Install dependencies
npm install

# Start frontend (runs on http://localhost:3001)
npm run dev
```

### 4. Open the app
Visit **http://localhost:3001** and log in with any test credential above.

---

## 🛡️ Security Features

- **RBAC** — Route and mutation-level role guards (`ADMIN`, `MANAGER`, `MEMBER`)
- **ReBAC** — Country-based access control (users can only order from restaurants in their own country)
- **Ownership Validation** — Members can only cancel their own orders
- **State Hardening** — Cancelled/Completed orders cannot be modified

---

## 🏗️ Admin Dashboard

Accessible only to `ADMIN` users at `/admin`:

- **Restaurant Fleet** — Create & delete restaurants globally
- **Menu Forge** — Add & remove menu items per restaurant
- **System Auditor** — View all orders across all users & countries
- **Payment Vault** — Manage payment gateways

---

## 📁 Project Structure

```
slooze-food-ordering/
├── backend/
│   ├── prisma/          # Schema & seed data
│   └── src/
│       ├── auth/        # Guards, middleware, decorators
│       ├── order/       # Order management
│       ├── restaurant/  # Restaurant & menu management
│       └── payment/     # Payment methods
└── frontend/
    └── src/
        ├── app/         # Next.js pages
        ├── components/  # Navbar, providers
        └── graphql/     # Queries & mutations
```
