import React, { useEffect, useState } from "react";
import "../styling/PrayerTimes.css";

const PrayerTimes = () => {
  const [prayerTimes, setPrayerTimes] = useState({});
  const [date, setDate] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");

  const names = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      const today = new Date();
      const day = today.getDate();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();
      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=Calgary&country=Canada&method=2`
      );
      const data = await response.json();
      const timings = data.data.timings;
      const readableDate = data.data.date.readable;
      setPrayerTimes(timings);
      setDate(readableDate);
    };

    fetchPrayerTimes();
  }, []);

  // Determine next prayer dynamically
  useEffect(() => {
    if (Object.keys(prayerTimes).length === 0) return;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let next = "";
    for (let name of names) {
      const time = prayerTimes[name];
      if (!time) continue;
      const [hour, min] = time.split(":").map(Number);
      const totalMinutes = hour * 60 + min;
      if (totalMinutes > currentMinutes) {
        next = name;
        break;
      }
    }
    if (!next) next = "Fajr"; // If after Isha, next is Fajr
    setNextPrayer(next);
  }, [prayerTimes]);

  return (
    <section className="prayer-section">
      <h2 className="section-title">Prayer Timings</h2>
      {nextPrayer && (
        <div className="next-prayer-card">
          <p className="upnext-label">Up Next</p>
          <h3 className="next-prayer-name">{nextPrayer}</h3>
          <p className="next-prayer-time">{prayerTimes[nextPrayer]}</p>
        </div>
      )}
      <p className="prayer-date"><br />{date}</p>


      <div className="prayer-grid">
        {names.map((name) => (
          <div
            key={name}
            className={`prayer-card ${
              name === nextPrayer ? "highlighted" : ""
            }`}
          >
            <h3 className="prayer-name">{name}</h3>
            <p className="prayer-time">{prayerTimes[name]}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PrayerTimes;
