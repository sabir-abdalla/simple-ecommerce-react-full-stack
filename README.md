# Sababy's Store — React + Express e-commerce

A small but complete storefront: browse a product catalogue, build a cart, and pay
through a checkout that posts to an Express API.

**[Live demo](https://simple-ecommerce-react-full-stack.onrender.com)**

## Where this started

This project began as the [HackerNoon full-stack tutorial](https://hackernoon.com/full-stack-web-application-using-react-node-js-express-and-webpack-97dbd5b9d708)
by Sandeep Raveesh. That tutorial is a boilerplate: it wires React, Express and
Webpack together and proves the plumbing works by calling `GET /api/getUsername`
and greeting whoever runs the server. It ships no product data, no routing and
nothing to click.

I kept its folder layout, build pipeline and the `getUsername` endpoint, and
expanded the skeleton into a shop. Roughly, what changed:

| The 2018 boilerplate | What I built on top of it |
|---|---|
| `GET /api/getUsername`, a greeting that proves the API works | `GET /api/products` serving a six-product catalogue, plus `POST /api/checkout` returning an order reference |
| One page rendering that greeting | Three routes (`/`, `/cart`, `/checkout`) sharing cart state through `App.js` |
| React 16 with `ReactDOM.render` | React 19 with `createRoot` and hooks |
| Webpack 4 (`url-loader`, `clean-webpack-plugin`) | Webpack 5 with asset modules and `output.clean` |
| Express 4 | Express 5 |
| ESLint 8 with an Airbnb config | ESLint 9 flat config |

The walkthrough below covers the storefront as it stands now, step by step.

## How it works

### 1. Browse the store

The landing route asks Express for the catalogue (`GET /api/products`) and renders
one card per product with its category, price and an **Add to cart** button. The
six products are defined in the API, so the client holds no catalogue data of its
own.

![The storefront](screenshots/01-store.jpg)

### 2. Build a cart

Adding a product pushes it into React state in `App.js` (the single source of
truth for the cart): a product already in the cart has its quantity incremented
instead of being duplicated. The cart page lists the items with quantity controls,
a remove link, and an order summary that adds a fixed $15.00 shipping charge. The
navbar badge shows the total number of items.

![Shopping cart](screenshots/02-cart.jpg)

### 3. Check out

**Proceed to checkout** opens a form (name, e-mail, address, card). Submitting it
posts the cart and total to `POST /api/checkout`; the button changes to
“Processing payment…” and is disabled while the request is in flight, so the form
cannot be submitted twice.

![Checkout](screenshots/03-checkout.jpg)

### 4. Confirmation

The API answers with a generated order reference; the cart is cleared and the
confirmation screen shows the order ID.

![Payment confirmation](screenshots/04-confirmation.jpg)

## How the pieces fit together

| Layer | What it does |
|---|---|
| React 19 + React Router 7 | Three routes (`/`, `/cart`, `/checkout`) sharing the cart state held in `App.js` |
| Express 5 | Serves the built client from `dist/` and exposes the API |
| Webpack 5 + Babel | Bundles the JSX client into `dist/` with asset modules for images |

The API surface is deliberately small:

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/products` | the six-product catalogue |
| `POST` | `/api/checkout` | accepts `{ cart, total }`, returns `{ success, orderId, message }` |
| `GET` | `/api/getUsername` | the server's username, used as a health check |

The cart lives in memory only — reloading the page starts a new basket — and the
checkout is simulated (a 1.5-second delay and a random order reference) rather
than talking to a payment provider.

## Tech stack

React 19 · React Router 7 · Express 5 · Webpack 5 · Babel · ESLint 9 · Node 20

## Run it locally

```bash
npm install
npm run dev      # client on http://localhost:3000, API on http://localhost:8080
```

`npm run dev` runs webpack-dev-server (hot reload, proxies `/api` to the API) and
nodemon side by side. For a production-style run, `npm start` builds `dist/` and
serves everything from the Express server on port 8080.
