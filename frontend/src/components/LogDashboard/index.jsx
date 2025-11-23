import { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class LogDashboard extends Component {
    state = {
        logs: [],
        loading: true,
        error: null
    };

    componentDidMount() {
        this.fetchLogs();
    }

    parseDate = (val) => {
        if (!val) return "N/A";
        // If it's already a string in ISO or local format, try to produce a readable string
        const d = (val instanceof Date) ? val : new Date(val);
        if (Number.isNaN(d.getTime())) return "N/A";
        return d.toLocaleString();
    };

    fetchLogs = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "/login";
            return;
        }

        this.setState({ loading: true, error: null });

        try {
            const res = await fetch("https://hrms-backend-2sro.onrender.com/api/logs", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 401) {
                alert("Session expired. Please login again.");
                localStorage.removeItem("token");
                window.location.href = "/login";
                return;
            }

            if (!res.ok) throw new Error("Failed to fetch logs");
            const data = await res.json();

            // Backend may return either:
            // - Sequelize rows with .User and .timestamp, or
            // - Controller-mapped objects with .user and .date
            const logs = (Array.isArray(data) ? data : []).map(log => {
                // prefer controller-mapped fields if present
                if (log.user || log.date) {
                    return {
                        id: log.id,
                        action: log.action,
                        user: log.user || (log.User ? log.User.name : "System"),
                        date: log.date ? this.parseDate(log.date) : (log.timestamp ? this.parseDate(log.timestamp) : "N/A")
                    };
                }

                // fallback for raw Sequelize include
                return {
                    id: log.id,
                    action: log.action,
                    user: log.User ? (log.User.name || "System") : "System",
                    date: log.timestamp ? this.parseDate(log.timestamp) : (log.createdAt ? this.parseDate(log.createdAt) : "N/A")
                };
            });

            this.setState({ logs, loading: false });
        } catch (err) {
            this.setState({ error: err.message || "Failed to load logs", loading: false });
        }
    };

    render() {
        const { logs, loading, error } = this.state;

        return (
            <div className="log-dashboard">
                <nav className="dashboard-nav">
                    <Link to="/dashboard">Employees</Link>
                    <Link to="/team">Teams</Link>
                    <Link to="/logs">Logs</Link>
                </nav>

                <h2>Logs</h2>
                {loading && <p>Loading...</p>}
                {error && <p className="error">{error}</p>}

                {!loading && logs.length === 0 && <p>No logs available.</p>}

                {logs.length > 0 && (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Action</th>
                                <th>User</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log.id}>
                                    <td>{log.id}</td>
                                    <td>{log.action}</td>
                                    <td>{log.user}</td>
                                    <td>{log.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        );
    };
};

export default LogDashboard;
