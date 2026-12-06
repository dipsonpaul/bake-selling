# KCYM Vaduthala Cake Selling

A cake selling website for KCYM Vaduthala. Customers browse cakes, add them to a cart, and place delivery orders. Every order is stored in an Excel workbook.

## Features

- Cake menu with cart and checkout
- Orders appended to `data/orders.xlsx`
- Product catalog written to `data/products.xlsx`
- Orders page with Excel download for unit records

## Run locally

```bash
npm install
npm run dev -- --port 4317
```

Open [http://localhost:4317](http://localhost:4317).

## Excel storage

| File | Purpose |
| --- | --- |
| `data/orders.xlsx` | One row per customer order |
| `data/products.xlsx` | Cake catalog snapshot |

Download from the site:

- Orders: `/api/orders/export`
- Products: `/api/products/export`

Or open the Orders page and use the download buttons.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # run production build
npm run lint     # lint
```
