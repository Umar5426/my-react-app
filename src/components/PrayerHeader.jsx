import React from "react";
import PrayerTimes from "./PrayerTimes";
import JummahSchedule from "./JummahSchedule";
import "./PrayerHeader.css";

const PrayerHeader = () => {
  return (
    <section className="prayer-header">
      <div className="prayer-wrapper">
        <div className="prayer-column">
          <PrayerTimes />
        </div>
        <div className="jummah-column">
          <JummahSchedule />
        </div>
      </div>
    </section>
  );
};

export default PrayerHeader;
