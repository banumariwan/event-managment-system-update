import { useEffect, useState } from "react";
import api from "../api/axios";
import EventForm from "./EventForm";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    try {
      const res = await api.get("events/");
      setEvents(res.data);
    } catch {
      setError("Failed to fetch events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleEventSaved = (event) => {
    if (selectedEvent) {
      setEvents((prev) =>
        prev.map((e) => (e.id === event.id ? event : e))
      );
      setSelectedEvent(null);
    } else {
      setEvents((prev) => [...prev, event]);
    }
  };


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`events/${id}/`);
      setEvents((prev) =>
        prev.filter((event) => event.id !== id)
      );
    } catch {
      alert("Failed to delete event");
    }
  };

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <EventForm
        onEventCreated={handleEventSaved}
        selectedEvent={selectedEvent}
      />

      <h2>Event List</h2>

      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.description}</td>
                <td>{new Date(event.date).toLocaleString()}</td>
                <td>
                  <button onClick={() => setSelectedEvent(event)}>
                    Edit
                  </button>


                  <button onClick={() => handleDelete(event.id)}
                   style={{ marginLeft: "8px", color: "red" }}>
                  Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
