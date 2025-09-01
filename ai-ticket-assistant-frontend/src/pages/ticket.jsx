import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import SafeMarkdown from "../components/safe-markdown";

export default function TicketDetailsPage() {
    const { id } = useParams()
    const [ticket, setTicket] = useState(null)
    const [loading, setLoading] = useState(true)

    const token = localStorage.getItem("token")

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/tickets/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                const data = await res.json()
                if (res.ok) {
                    setTicket(data.ticket)
                }
                else {
                    alert(data.message || "Failed to fetch ticket")
                }
            } catch (error) {
                console.error(error)
                alert("Something went wrong")
            }
            finally {
                setLoading(false)
            }
        }

        fetchTicket()
    }, [id])

    if (loading) return <div className="text-center mt-10">Loading Ticket Details...</div>
    if (!ticket) return <div className="text-center mt-10">Ticket Not found</div>
    /* console.log("typeof description:", typeof ticket.description);
    // console.log("isArray:", Array.isArray(ticket.description));
    // console.log("isNull:", ticket.description === null);
    // console.log("stringified:", JSON.stringify(ticket.description));
    // console.log("raw (repr):", ticket.description && ticket.description.replace ? ticket.description.replace(/\r/g, "\\r").replace(/\n/g, "\\n") : ticket.description);*/
    

    return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Ticket Details</h2>

      <div className="card bg-gray-800 shadow p-4 space-y-4">
        <h3 className="text-xl font-semibold">{ticket.title}</h3>
        <p>{ticket.description}</p>

        {/* Conditionally render extended details */}
        {ticket.status && (
          <>
            <div className="divider">Metadata</div>
            <p>
              <strong>Status:</strong> {ticket.status}
            </p>
            {ticket.priority && (
              <p>
                <strong>Priority:</strong> {ticket.priority}
              </p>
            )}

            {ticket.relatedSkills?.length > 0 && (
              <p>
                <strong>Related Skills:</strong>{" "}
                {ticket.relatedSkills.join(", ")}
              </p>
            )}

            {ticket.helpfulNotes && (
              <div>
                <strong>Helpful Notes:</strong>
                <div className="prose max-w-none rounded mt-2">
                <SafeMarkdown>{ticket.description}</SafeMarkdown>
                </div>
              </div>
            )}

            {ticket.assignedTo && (
              <p>
                <strong>Assigned To:</strong> {ticket.assignedTo?.email}
              </p>
            )}

            {ticket.createdAt && (
              <p className="text-sm text-gray-500 mt-2">
                Created At: {new Date(ticket.createdAt).toLocaleString()}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}