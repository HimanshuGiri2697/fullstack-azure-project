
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

const employees = [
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
          <Bell />
        </header>

        <section className="stats">
          <div className="stat-card">
            <Users />
            <h3>Total Employees</h3>
            <h2>150</h2>
          </div>

          <div className="stat-card">
            <UserCheck />
            <h3>Active Employees</h3>
            <h2>135</h2>
          </div>

          <div className="stat-card">
            <UserPlus />
            <h3>New Employees</h3>
            <h2>15</h2>
          </div>
        </section>

        <section className="employee-section">
          <h2>Employee Directory</h2>

          <div className="search">
            <Search size={18} />
            <input placeholder="Search employees..." />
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
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.role}</td>
                  <td>{employee.department}</td>
                  <td>{employee.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
