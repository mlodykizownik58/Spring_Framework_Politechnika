import { useEffect, useState } from "react";
import axios from "axios";

const TEAMS_API = "http://localhost:8080/ProjektKAPJBilety/api/teams";
const STADIUMS_API = "http://localhost:8080/ProjektKAPJBilety/api/stadiums";

function TeamsPage() {
    const [teams, setTeams] = useState([]);
    const [stadiums, setStadiums] = useState([]);

    const [form, setForm] = useState({
        name: "",
        city: "",
        foundedYear: "",
        homeStadiumId: ""
    });

    const [editingId, setEditingId] = useState(null);

    const loadTeams = async () => {
        const response = await axios.get(TEAMS_API);
        setTeams(response.data);
    };

    const loadStadiums = async () => {
        const response = await axios.get(STADIUMS_API);
        setStadiums(response.data);
    };

    useEffect(() => {
        loadTeams();
        loadStadiums();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const teamData = {
            name: form.name,
            city: form.city,
            foundedYear: Number(form.foundedYear),
            homeStadium: {
                id: Number(form.homeStadiumId)
            }
        };

        if (editingId) {
            await axios.put(`${TEAMS_API}/${editingId}`, teamData);
        } else {
            await axios.post(TEAMS_API, teamData);
        }

        setForm({
            name: "",
            city: "",
            foundedYear: "",
            homeStadiumId: ""
        });

        setEditingId(null);
        loadTeams();
    };

    const handleEdit = (team) => {
        setEditingId(team.id);

        setForm({
            name: team.name,
            city: team.city,
            foundedYear: team.foundedYear,
            homeStadiumId: team.homeStadium?.id || ""
        });
    };

    const handleDelete = async (id) => {
        await axios.delete(`${TEAMS_API}/${id}`);
        loadTeams();
    };

    return (
        <div>
            <h2 className="mb-4">Zarządzanie drużynami</h2>

            <div className="card mb-4">
                <div className="card-header">
                    {editingId ? "Edytuj drużynę" : "Dodaj drużynę"}
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Nazwa drużyny</label>
                            <input
                                className="form-control"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Miasto</label>
                            <input
                                className="form-control"
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Rok założenia</label>
                            <input
                                className="form-control"
                                type="number"
                                name="foundedYear"
                                value={form.foundedYear}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Stadion domowy</label>
                            <select
                                className="form-select"
                                name="homeStadiumId"
                                value={form.homeStadiumId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Wybierz stadion</option>
                                {stadiums.map((stadium) => (
                                    <option key={stadium.id} value={stadium.id}>
                                        {stadium.name} - {stadium.city}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button className="btn btn-primary" type="submit">
                            {editingId ? "Zapisz zmiany" : "Dodaj drużynę"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm({
                                        name: "",
                                        city: "",
                                        foundedYear: "",
                                        homeStadiumId: ""
                                    });
                                }}
                            >
                                Anuluj
                            </button>
                        )}
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-header">Lista drużyn</div>

                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nazwa</th>
                            <th>Miasto</th>
                            <th>Rok</th>
                            <th>Stadion domowy</th>
                            <th>Akcje</th>
                        </tr>
                        </thead>

                        <tbody>
                        {teams.map((team) => (
                            <tr key={team.id}>
                                <td>{team.id}</td>
                                <td>{team.name}</td>
                                <td>{team.city}</td>
                                <td>{team.foundedYear}</td>
                                <td>{team.homeStadium?.name}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => handleEdit(team)}
                                    >
                                        Edytuj
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(team.id)}
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {teams.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center">
                                    Brak drużyn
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

export default TeamsPage;