import React from "react";
import "./PrayerTimes.css";

const JummahSchedule = () => {
  const jummahData = [
    {
      khutbah: "1st Khutbah",
      time: "12:00 PM",
      khateeb: "Imam Kassem Hamood",
    },
    {
      khutbah: "2nd Khutbah",
      time: "12:30 PM",
      khateeb: "Imam Kassem Hamood",
    },
    {
      khutbah: "3rd Khutbah",
      time: "1:30 PM",
      khateeb: "Imam Mohamed Hani",
    },
  ];

  return (
    <section id="jummah" className="jummah-container">
      <h2 className="jummah-heading">Jummah Timings</h2>
      <div className="jummah-grid">
        {jummahData.map((item, idx) => (
          <div key={idx} className="jummah-card">
            <h3 className="jummah-khutbah">{item.khutbah}</h3>
            <p className="jummah-time">{item.time}</p>
            <p className="jummah-khateeb">{item.khateeb}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JummahSchedule;
