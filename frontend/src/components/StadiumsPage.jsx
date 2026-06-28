import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8080/ProjektKAPJBilety/api/stadiums'

function App() {
    const [stadiums, setStadiums] = useState([])
    const [form, setForm] = useState({
        name: '',
        city: '',
        capacity: ''
    })
    const [editingId, setEditingId] = useState(null)

    const loadStadiums = async () => {
        const response = await axios.get(API_URL)
        setStadiums(response.data)
    }

    useEffect(() => {
        loadStadiums()
    }, [])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const stadiumData = {
            name: form.name,
            city: form.city,
            capacity: Number(form.capacity)
        }

        if (editingId) {
            await axios.put(`${API_URL}/${editingId}`, stadiumData)
        } else {
            await axios.post(API_URL, stadiumData)
        }

        setForm({ name: '', city: '', capacity: '' })
        setEditingId(null)
        loadStadiums()
    }

    const handleEdit = (stadium) => {
        setEditingId(stadium.id)
        setForm({
            name: stadium.name,
            city: stadium.city,
            capacity: stadium.capacity
        })
    }

    const handleDelete = async (id) => {
        await axios.delete(`${API_URL}/${id}`)
        loadStadiums()
    }

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Zarządzanie Stadionami</h1>

            <div className="card mb-4">
                <div className="card-header">
                    {editingId ? 'Edytuj stadion' : 'Dodaj stadion'}
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Nazwa stadionu</label>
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
                            <label className="form-label">Pojemność</label>
                            <input
                                className="form-control"
                                name="capacity"
                                type="number"
                                value={form.capacity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button className="btn btn-primary" type="submit">
                            {editingId ? 'Zapisz zmiany' : 'Dodaj stadion'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={() => {
                                    setEditingId(null)
                                    setForm({ name: '', city: '', capacity: '' })
                                }}
                            >
                                Anuluj
                            </button>
                        )}
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-header">Lista stadionów</div>

                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nazwa</th>
                            <th>Miasto</th>
                            <th>Pojemność</th>
                            <th>Akcje</th>
                        </tr>
                        </thead>

                        <tbody>
                        {stadiums.map((stadium) => (
                            <tr key={stadium.id}>
                                <td>{stadium.id}</td>
                                <td>{stadium.name}</td>
                                <td>{stadium.city}</td>
                                <td>{stadium.capacity}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => handleEdit(stadium)}
                                    >
                                        Edytuj
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(stadium.id)}
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {stadiums.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    Brak stadionów
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default App