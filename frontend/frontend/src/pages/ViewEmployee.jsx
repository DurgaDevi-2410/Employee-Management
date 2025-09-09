import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUser } from "react-icons/fa";
import api from "../api";
import "./ViewEmployee.css";

export default function ViewEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/employees/${id}`);
        setEmp(res.data);
      } catch (err) {
        console.error(err);
        alert("Could not load employee");
      }
    })();
  }, [id]);

  if (!emp) return <div className="card">Loading...</div>;

  return (
    <div className="view-employee">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={() => navigate(-1)}>
           <span className="arrowadd">&#10094;</span>
        </button>
        <h2 className="title">View Employee Details</h2>
      </div>

      {/* Tab */}
      <div className="tab11">
        <FaUser className="tab-icon" />
        <span>Personal Information</span>
      </div>

      {/* Details */}
      <div className="details11">
        {/* Photo */}
        <div className="photo-section">
          {emp.photo ? (
            <img
              src={`http://localhost:5000/uploads/${emp.photo}`}
              alt="employee"
              className="photo"
            />
          ) : (
            <div className="photo placeholder">No Photo</div>
          )}
        </div>

        {/* Info */}
        <div className="info">
          <div className="row">
            <div className="col">
              <label>Name</label>
              <p>{emp.name}</p>
            </div>
            <div className="col">
              <label>Employee ID</label>
              <p>{emp.employee_id}</p>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <label>Department</label>
              <p>{emp.department}</p>
            </div>
            <div className="col">
              <label>Designation</label>
              <p>{emp.designation}</p>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <label>Project</label>
              <p>{emp.project}</p>
            </div>
            <div className="col">
              <label>Type</label>
              <p>{emp.type}</p>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <label>Status</label>
              <p>{emp.status}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
