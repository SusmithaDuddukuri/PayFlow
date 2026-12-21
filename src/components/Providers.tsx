"use client";

import { WalletProvider, useWallet } from "@/lib/store";
import LoginScreen from "./LoginScreen";

function AuthGate({ children }: { children: React.ReactNode }) {
  const { isLoaded, isAuthenticated } = useWallet();

  // Avoid flash while reading localStorage
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WalletProvider>
      <AuthGate>{children}</AuthGate>
    </WalletProvider>
  );
}
