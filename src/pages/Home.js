import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

function Home() {
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const res = await axios.get("http://localhost:8080/api/users");
        setUsers(res.data);
    };

    const handleCreateUser = async () => {
        try {
            await axios.post("http://localhost:8080/api/users", form);

            setShowModal(false);
            setForm({ username: "", email: "", password: "" });

            fetchUsers();
        } catch (err) {
            alert("Failed to create user");
        }
    };

    return (
        <div className="home-container">

            {/* HEADER */}
            <div className="header">
                👋 Welcome

                <button
                    className="add-btn"
                    onClick={() => setShowModal(true)}
                >
                    + Add User
                </button>
            </div>

            {/* USERS */}
            <div className="users-grid">
                {users.map((user) => (
                    <div key={user.id} className="user-card">

                        <h3>{user.username || "No Name"}</h3>
                        <p>{user.email}</p>

                        {/* ✅ SHOW PASSWORD */}
                        <p><b>Password:</b> {user.password}</p>

                        <div className="meta">📅 {user.createdAt}</div>
                        <div className="meta">🕒 {user.lastLogin || "Never"}</div>

                    </div>
                ))}
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="modal">
                    <div className="modal-box">

                        <h3>Add User</h3>

                        <input
                            placeholder="Username"
                            value={form.username}
                            onChange={(e) =>
                                setForm({ ...form, username: e.target.value })
                            }
                        />

                        <input
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />

                        <button onClick={handleCreateUser}>Create</button>
                        <button onClick={() => setShowModal(false)}>Cancel</button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Home;