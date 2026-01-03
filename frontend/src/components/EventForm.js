import { useState, useEffect } from "react";
import api from "../api/axios";

export default function EventForm({ onEventCreated, selectedEvent }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ ADDITION 2: fill form when editing
  useEffect(() => {
    if (selectedEvent) {
      setTitle(selectedEvent.title);
      setDescription(selectedEvent.description);
      setDate(selectedEvent.date.slice(0, 16));
    }
  }, [selectedEvent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let res;

      // ✅ ADDITION 3: create OR update
      if (selectedEvent) {
        res = await api.patch(`events/${selectedEvent.id}/`, {
          title,
          description,
          date,
        });
      } else {
        res = await api.post("events/", {
          title,
          description,
          date,
        });
      }

      onEventCreated(res.data);
      setTitle("");
      setDescription("");
      setDate("");
    } catch (err) {
      setError("Failed to save event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Optional UI improvement */}
      <h2>{selectedEvent ? "Edit Event" : "Create Event"}</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description: </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label>Date: </label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : selectedEvent
            ? "Update Event"
            : "Create Event"}
        </button>
      </form>
    </div>
  );
}
