"use client";

import { useState, createContext, useContext } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import QRModal from "./QRModal";

const QRContext = createContext<{ openQR: () => void }>({ openQR: () => {} });

export function useQR() {
  return useContext(QRContext);
}

export default function AppShell({
  children,
  title = "Dashboard",
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <QRContext.Provider value={{ openQR: () => setQrOpen(true) }}>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onScanQR={() => setQrOpen(true)}
        />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header title={title} onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
      </div>

      {qrOpen && <QRModal open={qrOpen} onClose={() => setQrOpen(false)} />}
    </QRContext.Provider>
  );
}
