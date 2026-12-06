# Jingle Bakes — KCYM Vaduthala

Christmas cake pre-order site for KCYM Sacred Heart Church, Vaduthala.

## Customer flow

1. Set quantity on a cake  
2. Add to cart  
3. Cart → Checkout → Finish order  

## Admin (hidden)

Open `/admin` and sign in with username + password.

Local sample login (when secrets are unset):

- Username: `admin`
- Password: `jinglebakes2026`

Admin can:

- View orders
- Download orders/products Excel
- Add / edit / delete products

## Excel files

- `data/orders.xlsx`
- `data/products.xlsx`

## Run locally

```bash
npm install
npm run dev
```
