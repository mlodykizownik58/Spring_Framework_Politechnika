import { useEffect, useState } from "react";
import axios from "axios";

const MATCHES_API = "http://localhost:8080/ProjektKAPJBilety/api/matches";
const TEAMS_API = "http://localhost:8080/ProjektKAPJBilety/api/teams";

function MatchesPage() {
    const [matches, setMatches] = useState([]);
    const [teams, setTeams] = useState([]);

    const [form, setForm] = useState({
        homeTeamId: "",
        awayTeamId: "",
        matchDate: "",
        ticketPrice: "",
        availableTickets: "",
        status: "PLANNED"
    });

    const [editingId, setEditingId] = useState(null);

    const loadMatches = async () => {
        const response = await axios.get(MATCHES_API);
        setMatches(response.data);
    };

    const loadTeams = async () => {
        const response = await axios.get(TEAMS_API);
        setTeams(response.data);
    };

    useEffect(() => {
        loadMatches();
        loadTeams();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const clearForm = () => {
        setForm({
            homeTeamId: "",
            awayTeamId: "",
            matchDate: "",
            ticketPrice: "",
            availableTickets: "",
            status: "PLANNED"
        });
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.homeTeamId === form.awayTeamId) {
            alert("Gospodarz i gość nie mogą być tą samą drużyną.");
            return;
        }

        const matchData = {
            homeTeam: { id: Number(form.homeTeamId) },
            awayTeam: { id: Number(form.awayTeamId) },
            matchDate: form.matchDate,
            ticketPrice: Number(form.ticketPrice),
            availableTickets: Number(form.availableTickets),
            status: form.status,
            homeScore: null,
            awayScore: null
        };

        if (editingId) {
            await axios.put(`${MATCHES_API}/${editingId}`, matchData);
        } else {
            await axios.post(MATCHES_API, matchData);
        }

        clearForm();
        loadMatches();
    };

    const handleEdit = (match) => {
        setEditingId(match.id);

        setForm({
            homeTeamId: match.homeTeam?.id || "",
            awayTeamId: match.awayTeam?.id || "",
            matchDate: match.matchDate ? match.matchDate.slice(0, 16) : "",
            ticketPrice: match.ticketPrice || "",
            availableTickets: match.availableTickets || "",
            status: match.status || "PLANNED"
        });
    };

    const handleDelete = async (id) => {
        await axios.delete(`${MATCHES_API}/${id}`);
        loadMatches();
    };

    return (
        <div>
            <h2 className="mb-4">Zarządzanie meczami</h2>

            <div className="card mb-4">
                <div className="card-header">
                    {editingId ? "Edytuj mecz" : "Dodaj mecz"}
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Gospodarz</label>
                            <select
                                className="form-select"
                                name="homeTeamId"
                                value={form.homeTeamId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Wybierz gospodarza</option>
                                {teams.map((team) => (
                                    <option key={team.id} value={team.id}>
                                        {team.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Gość</label>
                            <select
                                className="form-select"
                                name="awayTeamId"
                                value={form.awayTeamId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Wybierz gościa</option>
                                {teams.map((team) => (
                                    <option key={team.id} value={team.id}>
                                        {team.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Data meczu</label>
                            <input
                                className="form-control"
                                type="datetime-local"
                                name="matchDate"
                                value={form.matchDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Cena biletu</label>
                            <input
                                className="form-control"
                                type="number"
                                step="0.01"
                                name="ticketPrice"
                                value={form.ticketPrice}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Dostępne bilety</label>
                            <input
                                className="form-control"
                                type="number"
                                name="availableTickets"
                                value={form.availableTickets}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="PLANNED">PLANNED</option>
                                <option value="IN_PROGRESS">IN_PROGRESS</option>
                                <option value="FINISHED">FINISHED</option>
                                <option value="CANCELLED">CANCELLED</option>
                            </select>
                        </div>

                        <button className="btn btn-primary" type="submit">
                            {editingId ? "Zapisz zmiany" : "Dodaj mecz"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={clearForm}
                            >
                                Anuluj
                            </button>
                        )}
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-header">Lista meczów</div>

                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Mecz</th>
                            <th>Stadion</th>
                            <th>Data</th>
                            <th>Cena</th>
                            <th>Bilety</th>
                            <th>Status</th>
                            <th>Akcje</th>
                        </tr>
                        </thead>

                        <tbody>
                        {matches.map((match) => (
                            <tr key={match.id}>
                                <td>{match.id}</td>
                                <td>
                                    {match.homeTeam?.name} - {match.awayTeam?.name}
                                </td>
                                <td>{match.stadium?.name}</td>
                                <td>
                                    {
                                        Array.isArray(match.matchDate)
                                            ? `${match.matchDate[2].toString().padStart(2, "0")}.${match.matchDate[1].toString().padStart(2, "0")}.${match.matchDate[0]} ${match.matchDate[3].toString().padStart(2, "0")}:${match.matchDate[4].toString().padStart(2, "0")}`
                                            : match.matchDate
                                    }
                                </td>
                                <td>{match.ticketPrice} zł</td>
                                <td>{match.availableTickets}</td>
                                <td>{match.status}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => handleEdit(match)}
                                    >
                                        Edytuj
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(match.id)}
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {matches.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center">
                                    Brak meczów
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

export default MatchesPage;