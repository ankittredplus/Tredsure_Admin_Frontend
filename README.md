# 🚀 TREDSURE Admin Portal

![React](https://img.shields.io/badge/React-18-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Node](https://img.shields.io/badge/Node.js-Backend-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Status](https://img.shields.io/badge/status-active-success)

A **modern financial administration dashboard** designed to manage vendors, investors, deals, payouts, earnings, and transaction records in a centralized platform.

The **TREDSURE Admin Portal** provides administrators with tools to monitor financial operations, manage permissions, analyze reports, and control system workflows efficiently.

The platform focuses on **performance, scalability, and user-friendly design**, making it suitable for enterprise-level administrative operations.

---

# 📌 Table of Contents

* Overview
* Screenshots
* Key Features
* Application Modules
* System Architecture
* Technology Stack
* Folder Structure
* Installation Guide
* Environment Configuration
* Running the Project
* Production Build
* Deployment
* Security
* Performance Optimization
* Future Enhancements
* Contributing
* License
* Author

---

# 📖 Overview

TREDSURE Admin Portal is a **React-based administrative dashboard** that allows organizations to manage financial activities through a clean and structured interface.

The system helps administrators to:

• Monitor vendor operations
• Manage investor records
• Track deals and investments
• Monitor payouts and earnings
• Maintain financial ledgers
• Generate reports and analytics

The portal follows a **component-based architecture**, allowing easy scalability and future upgrades.

---

# 🖥 Screenshots

## Dashboard

![Dashboard](docs/screenshots/dashboard.png)

---

## Sidebar Navigation

![Sidebar](docs/screenshots/sidebar.png)

Modules available in sidebar:

* Dashboard
* Vendor
* Investor
* Deals
* Payouts
* Net Earnings
* Transaction Ledger
* Permissions
* Settings
* Contact & Support
* Reports

---

## Admin Interface Example

![Admin Panel](docs/screenshots/admin_panel.png)

---

# ⭐ Key Features

### 📊 Interactive Dashboard

* Real-time overview of platform activities
* Financial summaries
* Quick access widgets
* Recent activity logs

### 👥 Vendor Management

* Add and manage vendors
* Vendor profile management
* Vendor transaction monitoring

### 💼 Investor Management

* Investor onboarding
* Investment records
* Investor profiles

### 🤝 Deal Management

* Deal creation
* Investor association
* Deal progress tracking

### 💰 Payout System

* Manage payouts
* Track disbursement history
* Payment records

### 📈 Net Earnings

* Revenue tracking
* Profit calculations
* Financial performance overview

### 📑 Transaction Ledger

* Complete financial audit trail
* Transaction filtering
* Export capabilities

### 🔐 Permission Management

* Role-based access control
* User permissions
* Secure module access

### ⚙️ System Settings

* Application configuration
* Account preferences
* System control

### 📊 Reports & Analytics

* Financial reports
* Vendor reports
* Transaction reports
* Operational analytics

---

# 🏗 System Architecture

The application follows a **modular frontend architecture**.

```
User
  │
  ▼
React Frontend (Admin Portal)
  │
  ▼
API Layer (Axios Requests)
  │
  ▼
Backend Server
  │
  ▼
Database
```

The frontend communicates with backend APIs to fetch and update financial records.

---

# 🧰 Technology Stack

## Frontend

* React.js
* JavaScript (ES6+)
* HTML5
* CSS3

## Libraries

* React Router
* Axios
* React Icons
* Quill Rich Text Editor

## Development Tools

* Node.js
* NPM
* Git
* Figma (UI Design)

---

# 📂 Folder Structure

```
src
│
├── assets
│   ├── icons
│   └── images
│
├── components
│   ├── Navbar
│   ├── Sidebar
│   ├── Calendar
│   ├── Broadcast
│   └── Common
│
├── pages
│   ├── Dashboard
│   ├── Vendor
│   ├── Investor
│   ├── Deals
│   ├── Payouts
│   ├── NetEarnings
│   ├── Ledger
│   ├── Reports
│   └── Settings
│
├── services
│   └── api.js
│
├── utils
│   └── helpers.js
│
├── App.js
└── index.js
```

---

# ⚙️ Installation Guide

Clone the repository:

```
git clone https://github.com/yourusername/tredsure-admin-portal.git
```

Navigate to the project directory:

```
cd tredsure-admin-portal
```

Install dependencies:

```
npm install
```

---

# 🔑 Environment Configuration

Create a `.env` file in the root directory.

Example:

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=TREDSURE_ADMIN
```

---

# ▶ Running the Project

Start development server:

```
npm start
```

Application runs at:

```
http://localhost:5173
```

---

# 📦 Production Build

To generate optimized production build:

```
npm run build
```

Build files will be generated inside:

```
/build
```

---

# 🚀 Deployment

You can deploy the application using:

* Vercel
* Netlify
* AWS
* Firebase Hosting
* Docker

Deployment steps:

1. Create production build
2. Upload `/build` folder
3. Configure environment variables
4. Connect domain

---

# 🔐 Security

Security features implemented:

* Role-based access control
* Protected routes
* API authentication
* Secure token storage
* Permission validation

---

# ⚡ Performance Optimization

The system uses several optimization techniques:

* Lazy loading components
* Optimized rendering
* Component reuse
* Efficient state updates
* API request caching

---

# 🛣 Future Enhancements

Planned improvements:

* Real-time notifications
* Advanced analytics dashboard
* Mobile responsive improvements
* Dark / Light theme
* Exportable reports
* Audit logging
* Activity tracking

---

# 🤝 Contributing

Contributions are welcome.

Steps:

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push branch
5. Create Pull Request

---

# 📜 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Ankit**

React JS Developer
8102025681

---

# 🙏 Acknowledgements

Thanks to the design team for providing UI/UX through **Figma** and to all contributors who helped in building this platform.

---
