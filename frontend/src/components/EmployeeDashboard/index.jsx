import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import './index.css';

class EmployeeDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employees: [],
      loading: true,
      error: null,
      showForm: false,
      editing: false,
      formData: {
        id: null,
        first_name: '',
        last_name: '',
        email: '',
        phone: ''
      }
    };
  }

  componentDidMount() {
    this.loadEmployees();
  }

  loadEmployees = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      const response = await fetch('https://hrms-backend-2sro.onrender.com/api/employees', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem('token');
        window.location.href = "/login";
        return;
      }

      if (!response.ok) throw new Error('Failed to fetch employees');
      const data = await response.json();
      this.setState({ employees: data, loading: false });
    } catch (err) {
      this.setState({ error: err.message, loading: false });
    }
  };

  handleInput = (e) => {
    this.setState({
      formData: { ...this.state.formData, [e.target.name]: e.target.value }
    });
  };

  openCreateForm = () => {
    this.setState({
      showForm: true,
      editing: false,
      formData: { id: null, first_name: "", last_name: "", email: "", phone: "" }
    });
  };

  openEditForm = (emp) => {
    this.setState({
      showForm: true,
      editing: true,
      formData: {
        id: emp.id,
        first_name: emp.first_name,
        last_name: emp.last_name,
        email: emp.email,
        phone: emp.phone
      }
    });
  };

  deleteEmployee = async (id) => {
    const token = localStorage.getItem('token');
    if (!window.confirm("Are you sure?")) return;

    await fetch(`https://hrms-backend-2sro.onrender.com/api/employees/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    this.loadEmployees();
  };

  submitForm = async (e) => {
    e.preventDefault();
    const { editing, formData } = this.state;
    const token = localStorage.getItem('token');

    const apiUrl = editing
      ? `https://hrms-backend-2sro.onrender.com/api/employees/${formData.id}`
      : `https://hrms-backend-2sro.onrender.com/api/employees`;
    const method = editing ? "PUT" : "POST";

    await fetch(apiUrl, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    this.setState({ showForm: false });
    this.loadEmployees();
  };

  render() {
    const { employees, loading, error, showForm, editing, formData } = this.state;

    return (
      <div className="employee-dashboard">
        {/* Navigation */}
        <nav className="dashboard-nav">
          <Link to="/dashboard">Employees</Link>
          <Link to="/team">Teams</Link>
          <Link to="/logs">Logs</Link>
        </nav>

        <h2>Employee Dashboard</h2>
        <button onClick={this.openCreateForm}>Add Employee</button>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>
                  <button onClick={() => this.openEditForm(emp)}>Edit</button>
                  <button onClick={() => this.deleteEmployee(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {showForm && (
          <div className="form-container">
            <h3>{editing ? "Edit Employee" : "Add Employee"}</h3>
            <form onSubmit={this.submitForm}>
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={formData.first_name}
                onChange={this.handleInput}
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={this.handleInput}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={this.handleInput}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={this.handleInput}
              />
              <button type="submit">{editing ? "Update" : "Create"}</button>
              <button type="button" onClick={() => this.setState({ showForm: false })}>
                Cancel
              </button>
            </form>
          </div>
        )}
      </div>
    );
  }
}

export default EmployeeDashboard;
