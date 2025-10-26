import React, { useState } from "react";
import "./Events.css";

const Events = () => {
  const events = [
    {
      title: "Community Iftar",
      date: "April 29, 2025",
      time: "5:38 PM",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi id velit tincidunt, egestas mi vulputate, semper ante. Phasellus dictum mi in quam mollis, non venenatis risus tempor.",
      location: "Main Hall",
    },
    {
      title: "Youth Halaqa: Faith & Identity",
      date: "April 20, 2025",
      time: "2:00 PM",
      description:
        "A youth-led discussion on maintaining faith in a modern world. Learn, discuss, and share ideas with peers.",
      location: "Youth Room",
    },
    {
      title: "Eid ul-Fitr Celebration",
      date: "April 23, 2025",
      time: "10:00 AM",
      description:
        "Celebrate Eid with prayer, food, and festivities for the whole family.",
      location: "Masjid Grounds",
    },
    {
      title: "Qur'an Recitation Workshop",
      date: "May 3, 2025",
      time: "4:00 PM",
      description:
        "Enhance your recitation and tajweed with guidance from experienced instructors.",
      location: "Prayer Hall",
    },
    {
      title: "Community Clean-Up Day",
      date: "May 10, 2025",
      time: "9:00 AM",
      description:
        "Join us in helping clean and beautify the local neighborhood together.",
      location: "Masjid Entrance",
    },
    {
      title: "Family Potluck Night",
      date: "May 18, 2025",
      time: "6:30 PM",
      description:
        "Bring a dish and share a meal with the community for a night of fun and fellowship.",
      location: "Main Hall",
    },
  ];

  const [visibleCount, setVisibleCount] = useState(3);
  const showMore = () => setVisibleCount((prev) => prev + 3);

  return (
    <section id="events" className="events-section">
      <h2 className="events-heading">Upcoming Events</h2>

      <div className="events-grid">
        {events.slice(0, visibleCount).map((event, index) => (
          <div key={index} className="event-card">
            <h3 className="event-title">{event.title}</h3>
            <p className="event-date">
              {event.date} @ {event.time}
            </p>
            <p className="event-description">{event.description}</p>
            <p className="event-location">Location: {event.location}</p>
          </div>
        ))}
      </div>

      {visibleCount < events.length && (
        <div className="show-more-container">
          <button onClick={showMore} className="show-more-btn">
            Show More
          </button>
        </div>
      )}
    </section>
  );
};

export default Events;
