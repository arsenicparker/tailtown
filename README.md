# Tail Town

Full-stack pet-supplies e-commerce project.

## Stack
- Frontend: HTML, CSS and vanilla JavaScript
- Backend: Node.js and Express
- Database: MySQL

## Project layout
- `index.html`, `styles.css`, `app.js`, `cart-core.js`: browser application
- `backend/server.js`: Express API
- `database/tail_town_schema.sql`: database schema and product seed data
- `assets/`: responsive splash banners
- `tests/`: Node.js built-in unit tests for cart calculations

## Local setup
1. Install Node.js and MySQL.
2. Run `database/tail_town_schema.sql` in MySQL Workbench.
3. Run `npm install`.
4. Set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` and optionally `PORT` in your terminal. See `.env.example`. Do not commit real credentials.
5. Run `npm start`.
6. Serve the project folder with a local static server and open `index.html` through that server. The frontend calls `http://localhost:3000/api`.
7. Run `npm test` to execute the cart unit tests.

## Notes
- UPI is a simulated payment-flow demonstration; it is not a live payment-gateway integration.
- The 15-minute delivery statement is a project concept, not a fulfilment guarantee.
- The API currently uses permissive CORS for local academic development. Restrict it before public deployment.
