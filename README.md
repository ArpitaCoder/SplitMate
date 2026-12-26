<div align="center" >
<h1 >SplitMate </h1>

<h3>A MERN Stack Expense Management Application</h3>

<p >   Simplify expense tracking, manage shared bills, and keep track of who owes whom. </p>

**Live Demo**: https://splitmate-ashy.vercel.app

</div>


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

### 4. Setup the Frontend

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
### 5. AI-Assisted Development – CodeZero

CodeZero was used as an AI-powered development assistant during the development of SplitMate to organize the project, understand code relationships, identify issues, and improve the development workflow.

### Tasks Performed Using CodeZero

1. **Project Structure and Initialization:** Created the initial frontend and backend folder structures, initialized the backend using `npm init -y`, and set up the basic React frontend project.

2. **Backend Connectivity and Debugging:** Examined connections between backend modules, including routes, controllers, and models, to identify and resolve integration issues.

3. **Frontend–Backend API Integration:** Checked whether API requests from the frontend matched the corresponding backend endpoints and investigated integration errors.

4. **Code Analysis and Limitation Identification:** Analyzed the codebase to identify implementation limitations, missing functionality, and areas requiring improvement.

5. **Feature Planning:** Broke down application features, such as group expense management and expense splitting, into smaller and manageable development steps.

6. **Code Review and Error Resolution:** Reviewed code, investigated errors, explored possible improvements, and planned solutions to development issues.

---
## Author

**Arpita Sharma**

MCA Student | Full Stack Developer | MERN Stack Enthusiast

GitHub: [ArpitaCoder](https://github.com/ArpitaCoder)
