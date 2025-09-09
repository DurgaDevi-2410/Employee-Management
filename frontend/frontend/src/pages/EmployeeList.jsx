import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api"; // axios instance
import { FaPlus, FaTrash, FaEye, FaEdit } from "react-icons/fa";
import "./EmployeeList.css";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [q, setQ] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not fetch employees");
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/employees/${deleteId}`);
      setEmployees(employees.filter((e) => e.id !== deleteId));
      setShowModal(false);
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const filtered = employees.filter((emp) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return (
      (emp.name || "").toLowerCase().includes(s) ||
      (emp.employee_id || "").toLowerCase().includes(s) ||
      (emp.department || "").toLowerCase().includes(s) ||
      (emp.designation || "").toLowerCase().includes(s)
    );
  });

  return (
    <div className="card">
      {/* Header */}
      <div className="card-head">
        <h2>Employee</h2>

        <div className="search-box">
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
          <input
            type="text"
            className="search"
            placeholder="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <Link to="/add" className="btn add-btn">
          <FaPlus className="btn-icon" />
          Add New Employee
        </Link>
      </div>

      {/* Table */}
      <table className="table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Emp ID</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Project</th>
            <th>Type</th>
            <th>Status</th>
            <th style={{ minWidth: 140 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((emp) => (
            <tr key={emp.id}>
              <td>
                {emp.photo ? (
                  <img
                    src={`http://localhost:5000/uploads/${emp.photo}`}
                    alt="photo"
                    className="thumb"
                  />
                ) : (
                  <div className="thumb placeholder">No</div>
                )}
              </td>
              <td>{emp.name}</td>
              <td>{emp.employee_id}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.project}</td>
              <td>{emp.type}</td>
              <td>{emp.status}</td>
              <td className="actions">
                <Link to={`/view/${emp.id}`} className="icon-btn view">
                  <FaEye />
                </Link>
                <Link to={`/edit/${emp.id}`} className="icon-btn edit">
                  <FaEdit />
                </Link>
                <button
                  className="icon-btn delete"
                  onClick={() => confirmDelete(emp.id)}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <FaTrash className="modal-icon" />
            <p>Are you sure you want to Delete</p>
            <div className="modal-actions">
              <button
                className="btn cancel"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button className="btn yes" onClick={handleDelete}>
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
