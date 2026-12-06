export type Cake = {
  id: string;
  name: string;
  description: string;
  price: number;
  serves: string;
  flavor: string;
  image: string;
  popular?: boolean;
};

export type CartItem = {
  cakeId: string;
  name: string;
  price: number;
  quantity: number;
};

export type OrderItem = {
  cakeId: string;
  name: string;
  price: number;
  quantity: number;
  lineTotal: number;
};

export type Order = {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  deliveryDate: string;
  notes: string;
  items: OrderItem[];
  itemCount: number;
  subtotal: number;
  status: "new" | "confirmed" | "delivered";
};
