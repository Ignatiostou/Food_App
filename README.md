# Tomato — Food App

A full-stack food delivery project with a React storefront, a separate admin dashboard, and an Express/MongoDB API. Browse food by category, manage a shopping cart, and maintain the menu through the admin interface.

## App screenshot

![Tomato storefront showing the food banner and menu categories](docs/screenshots/food-app-home.png)

*Actual home page running locally in light mode. Menu categories and the banner are bundled assets; dish listings are loaded from the backend.*

## Features

- **Menu browsing:** explore categories such as salads, rolls, sandwiches, pasta, and noodles.
- **Shopping cart:** add or remove items, adjust quantities, and view totals.
- **User accounts:** register and sign in with JWT authentication and hashed passwords.
- **Checkout interface:** enter delivery details and view a summary including 10% tax.
- **Admin dashboard:** upload food images, add dishes, list menu items, and delete entries.
- **Theme switching:** light and dark appearance with a saved preference.
- **Responsive layout:** storefront and admin interfaces built with React and CSS.

## Tech stack

| Part | Technologies |
| --- | --- |
| Storefront | React 19, React Router, Vite 7, Axios, CSS |
| Admin | React 19, React Router, Vite 7, Axios, React Toastify, CSS |
| API | Node.js, Express 5, Mongoose, Multer |
| Authentication | JSON Web Tokens, bcrypt, validator |
| Storage | MongoDB for data; local `backend/uploads` for food images |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ and npm, compatible with Vite 7.
- MongoDB locally or a MongoDB Atlas database.

### 1. Clone and install

```bash
git clone https://github.com/Ignatiostou/Food_App.git
cd Food_App
npm install --prefix backend
npm install --prefix frontend
npm install --prefix admin
```

### 2. Configure the API

Create `backend/.env` with your own secret:

```dotenv
JWT_SECRET=replace_with_a_long_random_secret
```

The current database connection is configured directly in `backend/config/db.js`. Before starting the API, replace the connection argument with your own MongoDB URI. For an environment-based configuration, change that argument to `process.env.MONGODB_URI` and add the following to `backend/.env`:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/food-app
```

The API already loads environment variables with `dotenv/config`. Keep credentials in your local `.env` file, which Git ignores.

Create the image upload directory from the repository root:

```bash
mkdir backend/uploads
```

If the directory already exists, keep it. Uploaded files are stored locally and are ignored by Git.

### 3. Start the applications

Run each command in a separate terminal from the repository root:

```bash
# API: http://localhost:9000
npm run server --prefix backend
```

```bash
# Storefront: http://localhost:5173
npm run dev --prefix frontend -- --port 5173
```

```bash
# Admin: http://localhost:5174
npm run dev --prefix admin -- --port 5174
```

The API port is currently fixed at `9000`. Both clients use `http://localhost:9000`, configured in `frontend/src/context/StoreContext.jsx` and `admin/src/App.jsx`.

### 4. Add food and explore

1. Open `http://localhost:5174/add` to add a dish with an image, name, description, category, and price.
2. Visit `http://localhost:5174/list` to manage saved dishes.
3. Open or refresh the storefront to see the dishes from MongoDB.
4. Filter by category, add items to the cart, and open checkout to view the delivery form.

The storefront's banner and category section can be previewed without the API. Dish listings and account actions require the backend and database.

## Project structure

```text
Food_App/
├── frontend/                 # Customer storefront
│   └── src/
│       ├── components/       # Navigation, menu, food cards, login, footer
│       ├── context/          # Cart, API data, authentication token, theme
│       ├── pages/            # Home, cart, and checkout
│       └── App.jsx           # Customer routes
├── admin/                    # Menu management dashboard
│   └── src/
│       ├── components/       # Dashboard navigation
│       ├── pages/            # Add, list, and orders placeholder
│       └── App.jsx           # Admin routes and API URL
├── backend/
│   ├── config/               # Database connection
│   ├── controllers/          # Food and account operations
│   ├── models/               # Food and user schemas
│   ├── routes/               # Food and authentication endpoints
│   └── server.js             # Express entry point
└── docs/screenshots/          # README images
```

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Backend welcome message |
| GET | `/api/food/all` | List food items |
| POST | `/api/food/add` | Add food using multipart data, including an `image` file |
| DELETE | `/api/food/delete/:id` | Delete a food item and its uploaded image |
| POST | `/api/user/register` | Register an account |
| POST | `/api/user/login` | Sign in |
| GET | `/images/:filename` | Serve an uploaded food image |

## Build and lint

```bash
npm run build --prefix frontend
npm run build --prefix admin
npm run lint --prefix frontend
npm run lint --prefix admin
```

Each client also supports `npm run preview` from its own directory to preview the production build. The backend development command is `npm run server`; there is no backend build step.

## Current project status

- Checkout is an interface only: order submission and payment processing are not connected. Stripe is listed as a dependency, but no payment flow is wired into the API.
- The admin orders page is a placeholder.
- Cart contents are held in React state and reset on a page reload.
- Food-management endpoints currently have no authentication middleware; add admin authorization before exposing them publicly.
- For deployment on a case-sensitive filesystem, align the footer import in `frontend/src/App.jsx` with the actual `components/Footer` directory casing.
