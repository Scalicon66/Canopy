"use client";

import PhotoCheck from "./PhotoCheck";
import GardenAnalytics from "./GardenAnalytics";

export default function OverviewView() {
  return (
    <div className="space-y-6">
      {/* Photo check section */}
      <section>
        <PhotoCheck />
      </section>

      {/* Statistical Percentage Analysis */}
      <section>
        <GardenAnalytics />
      </section>
    </div>
  );
}
