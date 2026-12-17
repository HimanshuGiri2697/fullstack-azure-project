
import { useState } from "react";

import {
  Users,
  UserCheck,
  UserPlus,
  Building2,
  Search,
  LayoutDashboard,
  Settings,
  Bell,
} from "lucide-react";

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  status: "Active" | "Inactive";
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Software Engineer",
    department: "Engineering",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "HR Manager",
    department: "Human Resources",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "DevOps Engineer",
    department: "IT",
    status: "Inactive",
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.role} ${employee.department}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;
  const inactiveEmployees = totalEmployees - activeEmployees;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>EmployeeHub</h2>

        <nav>
          <p><LayoutDashboard size={18} /> Dashboard</p>
          <p><Users size={18} /> Employees</p>
          <p><Building2 size={18} /> Departments</p>
          <p><Settings size={18} /> Settings</p>
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <h1>Employee Dashboard</h1>
          <Bell size={22} />
        </header>

        <section className="stats">
          <div className="stat-card">
            <Users size={24} />
            <h3>Total Employees</h3>
            <h2>{totalEmployees}</h2>
          </div>

          <div className="stat-card">
            <UserCheck size={24} />
            <h3>Active Employees</h3>
            <h2>{activeEmployees}</h2>
          </div>

          <div className="stat-card">
            <UserPlus size={24} />
            <h3>Inactive Employees</h3>
            <h2>{inactiveEmployees}</h2>
          </div>
        </section>

        <section className="employee-section">
          <h2>Employee Directory</h2>

          <div className="search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.role}</td>
                    <td>{employee.department}</td>
                    <td>{employee.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
