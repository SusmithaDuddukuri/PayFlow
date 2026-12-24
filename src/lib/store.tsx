"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { Transaction, Card, Contact, WalletState } from "@/types";
import {
  INITIAL_BALANCE,
  mockTransactions,
  mockCards,
  mockContacts,
} from "./mock-data";
import { generateId } from "./utils";

interface User {
  name: string;
  email: string;
}

interface WalletContextType extends WalletState {
  isLoaded: boolean;
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  sendMoney: (to: string, amount: number, description: string) => void;
  requestMoney: (from: string, amount: number, description: string) => void;
  addTransaction: (txn: Omit<Transaction, "id" | "date" | "status">) => void;
  toggleCard: (cardId: string) => void;
}

const WalletContext = createContext<WalletContextType | null>(null);

const STORAGE_KEY = "payflow-wallet-v1";
const AUTH_KEY = "payflow-auth-v1";

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [cards, setCards] = useState<Card[]>(mockCards);
  const [contacts] = useState<Contact[]>(mockContacts);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Load state from localStorage (client only)
  useEffect(() => {
    const loadSavedState = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          if (parsed.balance !== undefined) {
            setBalance(parsed.balance);
          }

          if (parsed.transactions) {
            setTransactions(parsed.transactions);
          }

          if (parsed.cards) {
            setCards(parsed.cards);
          }
        }

        const auth = localStorage.getItem(AUTH_KEY);

        if (auth) {
          const parsedAuth = JSON.parse(auth);

          if (parsedAuth?.email) {
            setUser(parsedAuth);
            setIsAuthenticated(true);
          }
        }
      } catch (e) {
        console.warn("Failed to load state", e);
      }

      setIsLoaded(true);
    };

    const timeoutId = window.setTimeout(loadSavedState, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  // Persist wallet data
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ balance, transactions, cards })
      );
    } catch (e) {
      console.warn("Failed to save wallet state", e);
    }
  }, [balance, transactions, cards, isLoaded]);

  const login = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      // Simulated auth – accept any non-empty email + password length >= 4
      if (!email.trim() || !email.includes("@")) {
        return { ok: false, error: "Please enter a valid email" };
      }

      if (!password || password.length < 4) {
        return { ok: false, error: "Password must be at least 4 characters" };
      }

      // Small delay to feel real
      await new Promise((r) => setTimeout(r, 600));

      const name = email
        .split("@")[0]
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

      const newUser = {
        name,
        email: email.trim().toLowerCase(),
      };

      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));

      return { ok: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  const addTransaction = useCallback(
    (txn: Omit<Transaction, "id" | "date" | "status">) => {
      const newTxn: Transaction = {
        ...txn,
        id: generateId(),
        date: new Date().toISOString(),
        status: "completed",
      };

      setTransactions((prev) => [newTxn, ...prev]);

      if (txn.type === "send" || txn.type === "payment") {
        setBalance((b) => b - txn.amount);
      } else if (txn.type === "receive") {
        setBalance((b) => b + txn.amount);
      }
    },
    []
  );

  const sendMoney = useCallback(
    (to: string, amount: number, description: string) => {
      addTransaction({
        type: "send",
        amount,
        currency: "INR",
        description,
        counterparty: to,
        category: "Transfer",
      });
    },
    [addTransaction]
  );

  const requestMoney = useCallback(
    (from: string, amount: number, description: string) => {
      const newTxn: Transaction = {
        id: generateId(),
        type: "request",
        amount,
        currency: "INR",
        description,
        counterparty: from,
        status: "pending",
        date: new Date().toISOString(),
        category: "Transfer",
      };

      setTransactions((prev) => [newTxn, ...prev]);
    },
    []
  );

  const toggleCard = useCallback((cardId: string) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId ? { ...c, isActive: !c.isActive } : c
      )
    );
  }, []);

  return (
    <WalletContext.Provider
      value={{
        balance,
        currency: "INR",
        transactions,
        cards,
        contacts,
        isLoaded,
        isAuthenticated,
        user,
        login,
        logout,
        sendMoney,
        requestMoney,
        addTransaction,
        toggleCard,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);

  if (!ctx) {
    throw new Error("useWallet must be used within WalletProvider");
  }

  return ctx;
}
