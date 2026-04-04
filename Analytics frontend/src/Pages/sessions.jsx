import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { analyticsApi } from "../api/analyticsApi";

function getBadgeClass(score) {
  if (score >= 7.5) return "badge green";
  if (score >= 6) return "badge yellow";
  return "badge red";
}

export default function Sessions() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    subject: "",
    start_time: "",
    duration_min: "",
    productivity_score: "",
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["sessions"],
    queryFn: analyticsApi.getSessions,
  });

  const sessions = useMemo(() => {
    if (!data) return [];
    return Array.isArray(data) ? data : [];
  }, [data]);

  const mutation = useMutation({
    mutationFn: analyticsApi.addSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      queryClient.invalidateQueries({ queryKey: ["summary"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      queryClient.invalidateQueries({ queryKey: ["regression"] });
      queryClient.invalidateQueries({ queryKey: ["prediction"] });
      queryClient.invalidateQueries({ queryKey: ["integration"] });
      queryClient.invalidateQueries({ queryKey: ["optimal"] });

      setForm({
        subject: "",
        start_time: "",
        duration_min: "",
        productivity_score: "",
      });
    },
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    mutation.mutate({
      subject: form.subject,
      start_time: Number(form.start_time),
      duration_min: Number(form.duration_min),
      productivity_score: Number(form.productivity_score),
    });
  }

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div className="card">
        <h1 className="page-title">Study Sessions</h1>
        <p className="muted">
          This page is connected to your real Flask backend.
        </p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Add New Session</h2>
        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="e.g. Mathematics"
            required
          />

          <label>Start Time</label>
          <input
            name="start_time"
            type="number"
            value={form.start_time}
            onChange={handleChange}
            placeholder="e.g. 8"
            required
          />

          <label>Duration (minutes)</label>
          <input
            name="duration_min"
            type="number"
            value={form.duration_min}
            onChange={handleChange}
            placeholder="e.g. 60"
            required
          />

          <label>Productivity Score</label>
          <input
            name="productivity_score"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={form.productivity_score}
            onChange={handleChange}
            placeholder="e.g. 7.5"
            required
          />

          <button className="button" type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Adding..." : "Add Session"}
          </button>

          {mutation.isError ? (
            <p style={{ color: "crimson", marginTop: "12px" }}>
              {mutation.error?.message || "Failed to add session"}
            </p>
          ) : null}

          {mutation.isSuccess ? (
            <p style={{ color: "green", marginTop: "12px" }}>
              Session added successfully.
            </p>
          ) : null}
        </form>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>All Sessions</h2>

        {isLoading ? <p>Loading sessions...</p> : null}
        {isError ? <p style={{ color: "crimson" }}>{error.message}</p> : null}

        {!isLoading && !isError && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Subject</th>
                  <th>Start Time</th>
                  <th>Duration</th>
                  <th>Productivity</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((session, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{session.subject}</td>
                    <td>{session.start_time}</td>
                    <td>{session.duration_min} min</td>
                    <td>
                      <span className={getBadgeClass(Number(session.productivity_score))}>
                        {session.productivity_score}
                      </span>
                    </td>
                  </tr>
                ))}
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan="5">No sessions found.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}