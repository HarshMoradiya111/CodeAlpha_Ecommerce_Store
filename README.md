# CodeAlpha_Ecommerce_Store

Full stack internship project for CodeAlpha.

## Repo layout
- `backend/` - Express + MongoDB API
- `frontend/` - React + Vite storefront

## Setup
Backend:
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. Fill in MongoDB and JWT values
5. Run `npm start`

Frontend:
1. `cd frontend`
2. `npm install`
3. Optionally set `VITE_API_BASE_URL`
4. Run `npm run dev`

## Environment variables
Backend:
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

Frontend:
- `VITE_API_BASE_URL`

## Current backend features
- Auth: register and login with bcrypt and JWT
- Products: list, detail, and admin create
- Orders: create order and fetch a user's orders
- Authorization middleware for protected routes
- Demo product seeding when MongoDB is empty

## Current frontend features
- Product listing and product details
- Cart with localStorage persistence
- Login and registration screens
- Checkout flow protected by JWT auth
- Order history screen

## API summary
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `POST /api/orders`
- `GET /api/orders/:userId`

## GitHub repository name
Use this exact repo name:

`CodeAlpha_Ecommerce_Store`

## Push flow
If you are setting up the repo yourself, use:

```bash
git init
git add .
git commit -m "Initial CodeAlpha Ecommerce Store scaffold"
git branch -M main
git remote add origin https://github.com/<your-username>/CodeAlpha_Ecommerce_Store.git
git push -u origin main
```

## Submission checklist
1. Push source code to `CodeAlpha_Ecommerce_Store`.
2. Record a short demo video.
3. Post on LinkedIn tagging `@CodeAlpha` with the repo link.
4. Submit through the WhatsApp form.
5. Keep at least 2 to 3 completed tasks for certificate eligibility.

## Notes
- The backend seeds a small demo catalog the first time MongoDB is empty.
- The frontend uses React Router, so install dependencies before running it locally.
