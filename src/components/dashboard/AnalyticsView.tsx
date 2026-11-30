"use client";

import GardenAnalytics from "./GardenAnalytics";

export default function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-[22px] font-bold text-foreground">
          Analytics
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Statistical vitality &amp; climate metrics for your garden
        </p>
      </div>

      <GardenAnalytics />
    </div>
  );
}
