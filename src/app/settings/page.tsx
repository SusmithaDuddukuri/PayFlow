"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { LogoutIcon, XIcon, CheckIcon } from "@/components/Icons";
import { useWallet } from "@/lib/store";
import { getInitials } from "@/lib/utils";

type ModalKey =
  | "personal"
  | "banks"
  | "upi"
  | "security"
  | "notifications"
  | "language"
  | "currency"
  | "theme"
  | "help"
  | "support"
  | "terms"
  | "privacy"
  | null;

const MODAL_CONTENT: Record<
  Exclude<ModalKey, null>,
  { title: string; body: React.ReactNode }
> = {
  personal: {
    title: "Personal Information",
    body: (
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Name:</span>{" "}
          Editable from your profile
        </p>
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Email:</span>{" "}
          Used for login & alerts
        </p>
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Phone:</span>{" "}
          +91 ••••••4321 (verified)
        </p>
        <p className="text-xs text-slate-500 pt-2">
          Demo app – profile editing is simulated.
        </p>
      </div>
    ),
  },
  banks: {
    title: "Linked Bank Accounts",
    body: (
      <div className="space-y-3">
        {[
          { bank: "HDFC Bank", account: "•••• 4821", primary: true },
          { bank: "SBI", account: "•••• 9033", primary: false },
        ].map((b) => (
          <div
            key={b.account}
            className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800"
          >
            <div>
              <p className="font-medium text-slate-900 dark:text-white text-sm">
                {b.bank}
              </p>
              <p className="text-xs text-slate-500">{b.account}</p>
            </div>
            {b.primary && (
              <span className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                Primary
              </span>
            )}
          </div>
        ))}
      </div>
    ),
  },
  upi: {
    title: "UPI IDs",
    body: (
      <div className="space-y-2">
        {["aditya@payflow", "aditya@okaxis", "aditya@ybl"].map((id) => (
          <div
            key={id}
            className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800"
          >
            <span className="text-sm font-medium text-slate-900 dark:text-white">
              {id}
            </span>
            <CheckIcon className="w-4 h-4 text-emerald-500" />
          </div>
        ))}
      </div>
    ),
  },
  security: {
    title: "Security & PIN",
    body: (
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>• App PIN: Enabled (4-digit)</p>
        <p>• Biometric unlock: Available on supported devices</p>
        <p>• 2-Step verification: Email OTP</p>
        <p className="text-xs text-slate-500 pt-2">
          Change PIN / security settings are simulated in this demo.
        </p>
      </div>
    ),
  },
  notifications: {
    title: "Notifications",
    body: (
      <div className="space-y-3 text-sm">
        {["Payment alerts", "Request reminders", "Security alerts", "Offers & tips"].map(
          (label) => (
            <label
              key={label}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer"
            >
              <span className="text-slate-900 dark:text-white">{label}</span>
              <input
                type="checkbox"
                defaultChecked={label !== "Offers & tips"}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
          )
        )}
      </div>
    ),
  },
  language: {
    title: "Language",
    body: (
      <div className="space-y-2">
        {["English", "हिन्दी (Hindi)", "ಕನ್ನಡ (Kannada)", "தமிழ் (Tamil)"].map(
          (lang, i) => (
            <button
              key={lang}
              className={`w-full text-left p-3 rounded-xl text-sm transition ${
                i === 0
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                  : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {lang}
            </button>
          )
        )}
      </div>
    ),
  },
  currency: {
    title: "Currency",
    body: (
      <div className="space-y-2">
        {["INR (₹) – Indian Rupee", "USD ($)", "EUR (€)"].map((c, i) => (
          <button
            key={c}
            className={`w-full text-left p-3 rounded-xl text-sm transition ${
              i === 0
                ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    ),
  },
  theme: {
    title: "Theme",
    body: (
      <div className="space-y-2">
        {["System", "Light", "Dark"].map((t, i) => (
          <button
            key={t}
            className={`w-full text-left p-3 rounded-xl text-sm transition ${
              i === 0
                ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {t}
          </button>
        ))}
        <p className="text-xs text-slate-500 pt-2">
          Theme follows your system preference in this demo.
        </p>
      </div>
    ),
  },
  help: {
    title: "Help Center",
    body: (
      <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <p>• How to send money</p>
        <p>• How to request payments</p>
        <p>• Managing virtual cards</p>
        <p>• Understanding analytics</p>
        <p className="text-xs text-slate-500 pt-2">
          Full help articles would open here in a production app.
        </p>
      </div>
    ),
  },
  support: {
    title: "Contact Support",
    body: (
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Email:</span>{" "}
          support@payflow.app
        </p>
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Phone:</span>{" "}
          1800-123-4567
        </p>
        <p>
          <span className="font-medium text-slate-900 dark:text-white">Hours:</span>{" "}
          9 AM – 9 PM IST
        </p>
      </div>
    ),
  },
  terms: {
    title: "Terms of Service",
    body: (
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        This is a demo application. All payments, balances, and data are simulated
        and stored only in your browser. No real money is moved. By using PayFlow
        demo you agree that it is for demonstration purposes only.
      </p>
    ),
  },
  privacy: {
    title: "Privacy Policy",
    body: (
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        PayFlow demo stores data locally in your browser (localStorage). No data is
        sent to any server. Clearing site data or signing out removes your session.
        This is not a real financial product.
      </p>
    ),
  },
};

export default function SettingsPage() {
  const { user, logout } = useWallet();
  const [modal, setModal] = useState<ModalKey>(null);
  const displayName = user?.name || "User";
  const email = user?.email || "—";

  return (
    <AppShell title="Settings">
      <div className="max-w-2xl space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold">
              {getInitials(displayName)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {displayName}
              </h3>
              <p className="text-sm text-slate-500">{email}</p>
              <p className="text-xs text-indigo-600 font-medium mt-1">Premium Plan</p>
            </div>
          </div>
        </div>

        <SettingsSection title="Account">
          <SettingsItem label="Personal Information" onClick={() => setModal("personal")} />
          <SettingsItem label="Linked Bank Accounts" value="2 linked" onClick={() => setModal("banks")} />
          <SettingsItem label="UPI IDs" value="aditya@payflow" onClick={() => setModal("upi")} />
          <SettingsItem label="Security & PIN" onClick={() => setModal("security")} />
        </SettingsSection>

        <SettingsSection title="Preferences">
          <SettingsItem label="Notifications" value="Enabled" onClick={() => setModal("notifications")} />
          <SettingsItem label="Language" value="English" onClick={() => setModal("language")} />
          <SettingsItem label="Currency" value="INR (₹)" onClick={() => setModal("currency")} />
          <SettingsItem label="Theme" value="System" onClick={() => setModal("theme")} />
        </SettingsSection>

        <SettingsSection title="Support">
          <SettingsItem label="Help Center" onClick={() => setModal("help")} />
          <SettingsItem label="Contact Support" onClick={() => setModal("support")} />
          <SettingsItem label="Terms of Service" onClick={() => setModal("terms")} />
          <SettingsItem label="Privacy Policy" onClick={() => setModal("privacy")} />
        </SettingsSection>

        <button
          onClick={logout}
          className="flex items-center gap-2 w-full justify-center py-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-900/20 transition font-medium"
        >
          <LogoutIcon className="w-5 h-5" />
          Sign Out
        </button>
      </div>

      {modal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setModal(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {MODAL_CONTENT[modal].title}
              </h3>
              <button
                onClick={() => setModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <XIcon className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-5">{MODAL_CONTENT[modal].body}</div>
            <div className="px-5 pb-5">
              <button
                onClick={() => setModal(null)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800">
        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
          {title}
        </h4>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">{children}</div>
    </div>
  );
}

function SettingsItem({
  label,
  value,
  onClick,
}: {
  label: string;
  value?: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition text-left"
    >
      <span className="text-sm font-medium text-slate-900 dark:text-white">{label}</span>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-slate-500">{value}</span>}
        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}
