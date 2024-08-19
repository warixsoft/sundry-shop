export type Profile = {
  id: string;
  full_name: string;
  email: string | null;
  role: "shopper" | "staff";
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price_cents: number;
  in_stock: boolean;
};

export type Order = {
  id: string;
  user_id: string;
  status: string;
  created_at: string;
};
