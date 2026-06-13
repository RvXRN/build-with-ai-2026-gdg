export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  description: string;
  items: FAQItem[];
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutDetails {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  shippingOption: "ojol" | "ekspedisi";
  paymentMethod: "va" | "cc";
  bankCode?: string;
  ccNumber?: string;
  ccHolder?: string;
  ccExpiry?: string;
  ccCvv?: string;
}
