# Jingle Bakes — KCYM Vaduthala

Christmas cake pre-order site for KCYM Sacred Heart Church, Vaduthala. Customers browse cakes, checkout online, and every order is stored in an Excel workbook.

## Excel sheet

| File | Purpose |
| --- | --- |
| `data/orders.xlsx` | One row per customer order |
| `data/products.xlsx` | Cake catalog snapshot |

Download from **Orders → Download orders** (signed-in private/team viewers only).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:4317](http://localhost:4317). Locally, Cursor identity is simulated so order APIs work in development.

## Publish notes

Publish as **private** or **team** so order APIs and Excel downloads require Cursor sign-in. Public publish would leave customer records unprotected.
