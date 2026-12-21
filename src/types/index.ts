export type TransactionType = "send" | "receive" | "payment" | "request" | "refund" | "subscription";

export type TransactionStatus = "completed" | "pending" | "failed" | "cancelled";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string;
  counterparty: string;
  counterpartyAvatar?: string;
  status: TransactionStatus;
  date: string; // ISO
  category?: string;
  reference?: string;
}

export interface Card {
  id: string;
  name: string;
  last4: string;
  brand: "visa" | "mastercard" | "rupay" | "amex";
  expiry: string;
  balance?: number;
  isVirtual: boolean;
  isActive: boolean;
  color: string;
}

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  upiId?: string;
  avatar?: string;
  recentAmount?: number;
}

export interface WalletState {
  balance: number;
  currency: string;
  transactions: Transaction[];
  cards: Card[];
  contacts: Contact[];
}

export interface SpendingByCategory {
  category: string;
  amount: number;
  color: string;
}

export interface MonthlySpending {
  month: string;
  amount: number;
}
