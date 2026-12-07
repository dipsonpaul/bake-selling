# Jingle Bakes — KCYM Vaduthala

Christmas cake pre-order site for KCYM Sacred Heart Church, Vaduthala.

## Customer flow

1. Tap Add to cart  
2. Adjust quantity  
3. Cart → Checkout → Finish order  

## Admin (hidden)

Open `/admin` and sign in with the admin username and password configured as app secrets:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

Admin can view orders, download Excel, and edit products.

## Excel files

- `data/orders.xlsx`
- `data/products.xlsx`

## Run locally

```bash
npm install
npm run dev
```

Admin login on a published host needs the three secrets above. Do not put real passwords in the repository.
