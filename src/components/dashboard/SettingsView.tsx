"use client";

import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { usePlants } from "@/context/PlantContext";
import {
  Sun,
  Moon,
  Monitor,
  Bell,
  BellOff,
  Trash2,
  Info,
  Sprout,
  CheckCircle,
} from "lucide-react";

type NotifPref = "all" | "important" | "none";

export default function SettingsView() {
  const { theme, setTheme } = useTheme();
  const { plants, scannedPlants, diagnoses, notifications } = usePlants();

  const [notifPref, setNotifPref] = useState<NotifPref>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("canopy-notif-pref") as NotifPref) || "all";
    }
    return "all";
  });

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [cleared, setCleared] = useState(false);

  const handleNotifChange = (pref: NotifPref) => {
    setNotifPref(pref);
    localStorage.setItem("canopy-notif-pref", pref);
  };

  const handleClearData = () => {
    localStorage.removeItem("canopy-plants");
    localStorage.removeItem("canopy-scanned-plants");
    localStorage.removeItem("canopy-diagnoses");
    localStorage.removeItem("canopy-notifications");
    setShowClearConfirm(false);
    setCleared(true);
    setTimeout(() => window.location.reload(), 1200);
  };

  const themeOptions: {
    value: "light" | "dark" | "system";
    label: string;
    icon: typeof Sun;
  }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  const notifOptions: {
    value: NotifPref;
    label: string;
    desc: string;
    icon: typeof Bell;
  }[] = [
    {
      value: "all",
      label: "All notifications",
      desc: "Plant added, deleted, diagnosis alerts, reminders",
      icon: Bell,
    },
    {
      value: "important",
      label: "Important only",
      desc: "Diagnosis alerts and care reminders",
      icon: Bell,
    },
    {
      value: "none",
      label: "None",
      desc: "Mute all notifications",
      icon: BellOff,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-display text-[22px] font-bold text-foreground">
          Settings
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Manage your preferences and app data
        </p>
      </div>

      {/* Appearance */}
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs">
        <h2 className="text-display text-[15px] font-semibold text-foreground">
          Appearance
        </h2>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          Choose how Canopy looks to you
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = theme === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setTheme(opt.value)}
                className={`flex flex-col items-center gap-2 rounded-lg border p-3 sm:p-4 transition-all cursor-pointer ${
                  isActive
                    ? "border-primary bg-primary/8 ring-1 ring-primary/30"
                    : "border-border hover:border-primary/40 hover:bg-muted/50"
                }`}
              >
                <Icon
                  size={20}
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                />
                <span
                  className={`text-[12px] font-medium ${
                    isActive ? "text-primary" : "text-foreground"
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs">
        <h2 className="text-display text-[15px] font-semibold text-foreground">
          Notifications
        </h2>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          Control which notifications you receive
        </p>
        <div className="mt-4 space-y-2">
          {notifOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = notifPref === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => handleNotifChange(opt.value)}
                className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-primary bg-primary/8 ring-1 ring-primary/30"
                    : "border-border hover:border-primary/40 hover:bg-muted/50"
                }`}
              >
                <Icon
                  size={17}
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                />
                <div className="flex-1 min-w-0">
                  <span
                    className={`block text-[13px] font-medium ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="block text-[11px] text-muted-foreground truncate">
                    {opt.desc}
                  </span>
                </div>
                {isActive && (
                  <CheckCircle size={16} className="text-primary shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Data Management */}
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs">
        <h2 className="text-display text-[15px] font-semibold text-foreground">
          Data
        </h2>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          Manage your locally stored data
        </p>

        {/* Stats summary */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: "My plants", count: plants.length },
            { label: "Scanned", count: scannedPlants.length },
            { label: "Diagnoses", count: diagnoses.length },
            { label: "Notifications", count: notifications.length },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-border/80 bg-background/50 p-3 text-center"
            >
              <p className="text-display text-[18px] font-bold text-foreground">
                {s.count}
              </p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Clear data */}
        <div className="mt-4">
          {cleared ? (
            <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/8 p-3 text-[13px] font-medium text-primary">
              <CheckCircle size={16} />
              Data cleared — reloading...
            </div>
          ) : showClearConfirm ? (
            <div className="rounded-lg border border-destructive/30 bg-destructive/8 p-3">
              <p className="text-[13px] font-medium text-destructive">
                Clear all local data? This cannot be undone.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={handleClearData}
                  className="rounded-lg bg-destructive px-4 py-2 text-[12px] font-semibold text-destructive-foreground transition-colors hover:bg-destructive/90 cursor-pointer"
                >
                  Yes, clear everything
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="rounded-lg border border-border px-4 py-2 text-[12px] font-medium text-foreground transition-colors hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-destructive transition-colors hover:bg-destructive/8 hover:border-destructive/30 cursor-pointer"
            >
              <Trash2 size={15} />
              Clear all local data
            </button>
          )}
        </div>
      </section>

      {/* About */}
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Sprout size={19} />
          </span>
          <div>
            <h2 className="text-display text-[15px] font-semibold text-foreground">
              Canopy
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Version 1.0.0 · Plant health, made clearer
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/50 p-3">
          <Info size={14} className="mt-0.5 shrink-0 text-muted-foreground" />
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            All data is stored locally in your browser. Connect Supabase in your
            environment variables for cloud persistence.
          </p>
        </div>
      </section>
    </div>
  );
}
