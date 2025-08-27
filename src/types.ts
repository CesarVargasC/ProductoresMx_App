export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  provider: string;
  type: string;
  popular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  provider: string;
  type: string;
}

export interface ShippingData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}