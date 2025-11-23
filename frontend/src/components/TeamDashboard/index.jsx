import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class TeamDashboard extends Component {
    state = {
        employees: [],
        teams: [], // array of { id, name }
        loading: true,
        error: null,
        saving: false
    };

    componentDidMount() {
        this.loadTeams();
        this.loadEmployees();
    }

    loadTeams = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        try {
            const res = await fetch("https://hrms-backend-2sro.onrender.com/api/teams", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("Failed to fetch teams");
            const data = await res.json();
            console.log(data);
            // ensure teams are objects { id, name }
            const teams = data.map(t => ({ id: t.id, name: t.name }));
            this.setState({ teams });
        } catch (err) {
            console.error("loadTeams:", err);
        }
    };

    loadEmployees = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "/login";
            return;
        }

        this.setState({ loading: true, error: null });

        try {
            const res = await fetch("https://hrms-backend-2sro.onrender.com/api/employees", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 401) {
                alert("Session expired. Please login again.");
                localStorage.removeItem("token");
                window.location.href = "/login";
                return;
            }

            if (!res.ok) throw new Error("Failed to fetch employees");
            const data = await res.json();

            // normalize employee teams to `teams: ['Name','Name']`
            const employees = data.map(emp => ({
                ...emp,
                teams: emp.Teams && Array.isArray(emp.Teams) ? emp.Teams.map(t => t.name) : []
            }));

            this.setState({ employees, loading: false });
        } catch (err) {
            this.setState({ error: err.message || "Failed to load employees", loading: false });
        }
    };

    toggleTeam = (empId, teamName) => {
        const employees = this.state.employees.map(emp => {
            if (emp.id === empId) {
                const has = emp.teams.includes(teamName);
                const teams = has ? emp.teams.filter(t => t !== teamName) : [...emp.teams, teamName];
                return { ...emp, teams };
            }
            return emp;
        });
        this.setState({ employees });
    };

    // Synchronize the employee's teams with the backend.
    // Calls POST /api/teams/:teamId/assign to add, and DELETE /api/teams/:teamId/unassign to remove.
    saveTeams = async (emp) => {
        const token = localStorage.getItem("token");
        if (!token) { alert("Not authenticated"); return; }

        const { teams: allTeams } = this.state;
        if (!Array.isArray(allTeams) || allTeams.length === 0) {
            alert("No teams defined.");
            return;
        }

        this.setState({ saving: true });

        try {
            // For each team in system, decide assign or unassign for this employee
            for (const t of allTeams) {
                const shouldBeAssigned = emp.teams.includes(t.name);

                if (shouldBeAssigned) {
                    // assign -> POST /api/teams/:teamId/assign
                    const res = await fetch(`https://hrms-backend-2sro.onrender.com/api/teams/${t.id}/assign`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },
                        body: JSON.stringify({ employeeIds: [emp.id] })
                    });
                    if (!res.ok) {
                        // log and continue, but throw if it's a server error
                        const text = await res.text();
                        console.warn(`Assign failed for team ${t.id}:`, text);
                    }
                } else {
                    // unassign -> DELETE /api/teams/:teamId/unassign
                    const res = await fetch(`https://hrms-backend-2sro.onrender.com/api/teams/${t.id}/unassign`, {
                        method: "DELETE",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },
                        body: JSON.stringify({ employeeIds: [emp.id] })
                    });
                    if (!res.ok) {
                        const text = await res.text();
                        console.warn(`Unassign failed for team ${t.id}:`, text);
                    }
                }
            }

            // reload employees to reflect true server state
            await this.loadEmployees();
            alert("Teams synchronized successfully.");
        } catch (err) {
            console.error("saveTeams error:", err);
            alert("Failed to save teams: " + (err.message || ""));
        } finally {
            this.setState({ saving: false });
        }
    };

    render() {
        const { employees, teams, loading, error, saving } = this.state;

        return (
            <div className="team-dashboard">
                <nav className="dashboard-nav">
                    <Link to="/dashboard">Employees</Link>
                    <Link to="/team">Teams</Link>
                    <Link to="/logs">Logs</Link>
                </nav>

                <h2>Team Dashboard</h2>
                {loading && <p>Loading...</p>}
                {error && <p className="error">{error}</p>}

                {!loading && employees.length === 0 && <p>No employees found.</p>}

                {/* Show message if there are no teams configured */}
                {!loading && teams.length === 0 && <p>No teams configured yet.</p>}

                {/* Render table even if teams array is empty (will show only ID/Name/Actions) */}
                {!loading && employees.length > 0 && (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                {teams.map(t => <th key={t.id}>{t.name}</th>)}
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.map(emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.first_name} {emp.last_name}</td>

                                    {teams.map(t => (
                                        <td key={t.id}>
                                            <input
                                                type="checkbox"
                                                checked={emp.teams?.includes(t.name) || false}
                                                onChange={() => this.toggleTeam(emp.id, t.name)}
                                            />
                                        </td>
                                    ))}

                                    <td>
                                        <button onClick={() => this.saveTeams(emp)} disabled={saving}>
                                            {saving ? "Saving..." : "Save"}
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
}

export default TeamDashboard;
