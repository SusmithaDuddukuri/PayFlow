"use client";

import { useState, useEffect } from "react";
import { XIcon, CheckIcon } from "./Icons";
import { useWallet } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

interface QRModalProps {
  open: boolean;
  onClose: () => void;
}

export default function QRModal({ open, onClose }: QRModalProps) {
  const { sendMoney, balance } = useWallet();
  const [step, setStep] = useState<"scan" | "confirm" | "success">("scan");
  const [scanning, setScanning] = useState(false);

  // Mock scan result
  const mockMerchant = {
    name: "Cafe Coffee Day",
    upi: "ccd@payflow",
    amount: 320,
  };

  useEffect(() => {
    if (!open) {
      setStep("scan");
      setScanning(false);
    }
  }, [open]);

  if (!open) return null;

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setStep("confirm");
    }, 1800);
  };

  const handlePay = () => {
    if (mockMerchant.amount > balance) return;
    sendMoney(mockMerchant.name, mockMerchant.amount, "QR Payment");
    setStep("success");
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            {step === "scan" && "Scan QR Code"}
            {step === "confirm" && "Confirm Payment"}
            {step === "success" && "Payment Successful"}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <XIcon className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-5">
          {step === "scan" && (
            <div className="space-y-5">
              {/* Mock camera viewfinder */}
              <div className="relative aspect-square rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-8 border-2 border-white/40 rounded-lg" />
                <div className="absolute top-8 left-8 w-6 h-6 border-t-2 border-l-2 border-indigo-400 rounded-tl" />
                <div className="absolute top-8 right-8 w-6 h-6 border-t-2 border-r-2 border-indigo-400 rounded-tr" />
                <div className="absolute bottom-8 left-8 w-6 h-6 border-b-2 border-l-2 border-indigo-400 rounded-bl" />
                <div className="absolute bottom-8 right-8 w-6 h-6 border-b-2 border-r-2 border-indigo-400 rounded-br" />

                {scanning ? (
                  <div className="text-center">
                    <div className="w-10 h-10 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-white text-sm">Scanning...</p>
                  </div>
                ) : (
                  <p className="text-slate-400 text-sm text-center px-6">
                    Point your camera at a QR code
                  </p>
                )}

                {/* Scan line animation */}
                {scanning && (
                  <div className="absolute left-10 right-10 h-0.5 bg-indigo-400 animate-pulse top-1/2" />
                )}
              </div>

              <button
                onClick={handleScan}
                disabled={scanning}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-60 transition"
              >
                {scanning ? "Scanning..." : "Simulate Scan"}
              </button>
              <p className="text-xs text-center text-slate-500">
                Demo: Click “Simulate Scan” to mock a QR payment
              </p>
            </div>
          )}

          {step === "confirm" && (
            <div className="space-y-5">
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center mx-auto mb-3 text-indigo-600 font-bold text-lg">
                  CC
                </div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {mockMerchant.name}
                </p>
                <p className="text-sm text-slate-500">{mockMerchant.upi}</p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 text-center">
                <p className="text-sm text-slate-500 mb-1">Amount</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {formatCurrency(mockMerchant.amount)}
                </p>
              </div>

              <p className="text-xs text-center text-slate-500">
                Available balance: {formatCurrency(balance)}
              </p>

              <button
                onClick={handlePay}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                Pay {formatCurrency(mockMerchant.amount)}
              </button>
            </div>
          )}

          {step === "success" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
                <CheckIcon className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                Payment Successful
              </h4>
              <p className="text-slate-500 mt-1">
                {formatCurrency(mockMerchant.amount)} paid to{" "}
                {mockMerchant.name}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
