import { useEffect, useState } from "react";
import axios from "axios";

const TICKETS_API = "http://localhost:8080/ProjektKAPJBilety/api/tickets";

function ClientTicketsPage() {
    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState("");

    const userEmail = localStorage.getItem("userEmail");

    const loadTickets = async () => {
        const response = await axios.get(TICKETS_API);

        const myTickets = response.data.filter(
            (ticket) => ticket.customerEmail === userEmail
        );

        setTickets(myTickets);
    };

    useEffect(() => {
        loadTickets();
    }, []);

    const formatDate = (dateValue) => {
        if (!dateValue) return "-";

        if (Array.isArray(dateValue)) {
            const [year, month, day, hour = 0, minute = 0] = dateValue;

            return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        }

        return String(dateValue).replace("T", " ");
    };

    const getStatusBadge = (status) => {
        if (status === "OPLACONY") {
            return <span className="badge bg-success">OPŁACONY</span>;
        }

        if (status === "ANULOWANY") {
            return <span className="badge bg-danger">ANULOWANY</span>;
        }

        return <span className="badge bg-warning text-dark">ZAREZERWOWANY</span>;
    };

    const handlePay = async (ticketId) => {
        try {
            await axios.put(`${TICKETS_API}/${ticketId}/pay`);

            setMessage("Bilet został opłacony.");
            loadTickets();

        } catch (error) {
            setMessage("Nie udało się opłacić biletu.");
        }
    };

    const handleCancel = async (ticketId) => {
        try {
            await axios.delete(`${TICKETS_API}/${ticketId}`);

            setMessage("Bilet został anulowany.");
            loadTickets();

        } catch (error) {
            setMessage("Nie udało się anulować biletu.");
        }
    };

    const handleDownloadPdf = (ticketId) => {
        window.open(`${TICKETS_API}/${ticketId}/pdf`, "_blank");
    };

    return (
        <div>
            <h2 className="mb-4">Moje bilety</h2>

            {message && (
                <div className="alert alert-info">
                    {message}
                </div>
            )}

            <div className="card">
                <div className="card-header">
                    Lista Twoich biletów
                </div>

                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>Mecz</th>
                            <th>Ilość</th>
                            <th>Cena</th>
                            <th>Status</th>
                            <th>Rezerwacja</th>
                            <th>Wygasa</th>
                            <th>Opłacono</th>
                            <th>Akcje</th>
                        </tr>
                        </thead>

                        <tbody>
                        {tickets.map((ticket) => (
                            <tr key={ticket.id}>
                                <td>
                                    {ticket.match?.homeTeam?.name} - {ticket.match?.awayTeam?.name}
                                </td>

                                <td>{ticket.quantity}</td>
                                <td>{ticket.totalPrice} zł</td>
                                <td>{getStatusBadge(ticket.status)}</td>
                                <td>{formatDate(ticket.reservedAt)}</td>
                                <td>{formatDate(ticket.expiresAt)}</td>
                                <td>{formatDate(ticket.paidAt)}</td>

                                <td>
                                    {ticket.status === "ZAREZERWOWANY" && (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => handlePay(ticket.id)}
                                            >
                                                Opłać
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleCancel(ticket.id)}
                                            >
                                                Anuluj
                                            </button>
                                        </>
                                    )}

                                    {ticket.status === "OPLACONY" && (
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => handleDownloadPdf(ticket.id)}
                                        >
                                            Pobierz PDF
                                        </button>
                                    )}

                                    {ticket.status === "ANULOWANY" && (
                                        <span className="text-muted">
                                            Brak akcji
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {tickets.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center">
                                    Nie masz jeszcze żadnych biletów.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ClientTicketsPage;