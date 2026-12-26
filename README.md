# SplitMate

<h3 align="center">A MERN Stack Expense Management Application\</h3>

<p align="center">   Simplify expense tracking, manage shared bills, and keep track of who owes whom. \</p>

<p align="center">   \<a href="ADD_YOUR_VERCEL_LINK_HERE">Live Demo\</a> 
<a href="[https://github.com/ArpitaCoder/SplitMate](https://github.com/ArpitaCoder/SplitMate)">GitHub Repository\</a> </p>

---

## About the Project

SplitMate is a full-stack MERN application designed to simplify personal expense tracking and shared expense management.

It allows users to manage monthly budgets, connect with friends through unique invite codes, create expense-sharing groups, record shared expenses, and automatically calculate balances to determine who owes whom.

The application provides a centralized platform for managing both individual and group expenses.

---

## Features and Functionality

- **User Authentication:** Secure registration and login using JWT-based authentication and password hashing.
- **User Connections:** Connect with other users through unique invite codes and manage connection requests.
- **Group Management:** Create expense-sharing groups and add connected users as group members.
- **Personal Expense Tracking:** Add and manage individual expenses privately.
- **Monthly Budget:** Set and monitor a monthly spending budget.
- **Group Expense Management:** Allow group members to add and view shared expenses.
- **Equal Expense Splitting:** Automatically divide expenses equally among selected participants.
- **Balance Calculation:** Calculate how much each member owes or should receive.
- **Dashboard:** View monthly spending, budget details, groups, pending requests, and recent expenses.
- **Theme Switching:** Switch between light and dark themes.

---

## Technologies Used

| Category          | Technologies                     |
| ----------------- | -------------------------------- |
| Frontend          | React.js, Vite, React Router     |
| Styling           | CSS                              |
| Backend           | Node.js, Express.js              |
| Database          | MongoDB, Mongoose                |
| Authentication    | JWT, bcryptjs, HTTP-only Cookies |
| API Communication | Axios                            |
| Icons             | Lucide React                     |
| Version Control   | Git, GitHub                      |

---

## Application Architecture

SplitMate follows a client-server architecture with an MVC-style backend structure.

### Architecture Overview

```text
                 SplitMate Application
                          |
             +------------+------------+
             |                         |
          Frontend                  Backend
        React + Vite             Node.js + Express
             |                         |
       React Components             API Routes
       Pages & Context                  |
       Axios Service               Middleware
             |                         |
             +---- HTTP Requests ------+
                                       |
                                  Controllers
                                       |
                                    Models
                                       |
                                    MongoDB
```

### Main Components

- **Frontend:** Handles the user interface, navigation, authentication state, and API communication.
- **Backend:** Handles application logic, authentication, validation, and REST API endpoints.
- **Database:** MongoDB stores user accounts, connections, groups, and expense records.
- **Authentication:** JWT tokens stored in HTTP-only cookies are used to authenticate protected requests.

---

## Setup and Installation

Follow these steps to run SplitMate locally.

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ArpitaCoder/SplitMate.git
cd SplitMate
```

### 2. Setup the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```
### 3. Configure Environment Variables

A .env.example file is provided inside the backend directory as a reference for the required environment variables.

Create your own .env file by copying .env.example and configure the values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Setup the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd SplitMate/frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

---

## Running the Application

1. Make sure your MongoDB database is configured and accessible.
2. Start the backend server.
3. Start the frontend development server in a separate terminal.
4. Open `http://localhost:5173` in your browser.
5. Register an account or log in to start using SplitMate.

---

## Live Demo

Explore the deployed application:

\<p align="center">
&#x20; \<a href="ADD_YOUR_VERCEL_LINK_HERE">
&#x20;   \<strong>Visit SplitMate\</strong>
&#x20; \</a>
\</p>

---

## Author

**Arpita Sharma**

MCA Student | Full Stack Developer | MERN Stack Enthusiast

- GitHub: [ArpitaCoder](https://github.com/ArpitaCoder)
