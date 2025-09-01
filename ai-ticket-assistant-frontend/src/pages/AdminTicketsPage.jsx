// src/pages/AdminTicketsPage.jsx
import React, { useContext, useEffect, useState } from 'react';
import {AuthProvider} from "../components/auth-context"; // expects default export

const STATUSES = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' }, // align with backend enum e.g. in_progress
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
  { value: 'rejected', label: 'Rejected' },
];

export default function AdminTicketsPage() {
  const { token } = useContext(AuthProvider);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState({});

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/tickets', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Failed to fetch tickets');
      const data = await res.json();
      setTickets(data.tickets || data);
    } catch (err) {
      console.error(err);
      alert('Failed to load tickets: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
    // you may want to re-run when token changes: [token]
  }, []);

  const handleStatusChange = async (ticketId, newStatus) => {
    if (!window.confirm(`Change status to "${newStatus}"?`)) return;
    setSaving(prev => ({ ...prev, [ticketId]: true }));

    try {
      const res = await fetch(`/api/admin/tickets/${ticketId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({ message: "Unknown Error" }));
        throw new Error(errBody.message || "Failed to update status");
      }

      const body = await res.json();
      const ticket = body.ticket || body; // adapt to API shape

      setTickets(prev => prev.map(t => (t._id === ticket._id ? ticket : t)));
      alert("Status updated");
    } catch (err) {
      console.error(err);
      alert("Error updating status: " + (err.message || err));
    } finally {
      setSaving(prev => ({ ...prev, [ticketId]: false }));
    }
  };

  if (loading) return <div>Loading tickets...</div>;

  return (
    <div>
      <h2>Admin - Tickets</h2>
      <table>
        <thead>
          <tr>
            <td>_id</td>
            <td>Title</td>
            <td>Created By</td>
            <td>Current Status</td>
            <td>Change Status</td>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket._id}>
              <td style={{ maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis' }}>{ticket._id}</td>
              <td>{ticket.title}</td>
              <td>{ticket.createdBy?.email || ticket.createdBy}</td>
              <td>{ticket.status}</td>
              <td>
                <select
                  value={ticket.status}
                  onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                  disabled={!!saving[ticket._id]}
                >
                  {STATUSES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
                {saving[ticket._id] && <span style={{ marginLeft: 8 }}>Saving…</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
