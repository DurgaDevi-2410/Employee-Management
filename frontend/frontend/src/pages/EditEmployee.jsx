import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaUser, FaCamera } from "react-icons/fa";
import api from "../api";
import "./EditEmployee.css";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    employee_id: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
    photo: "",
  });
  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await api.get(`/employees/${id}`);
      setForm(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not load employee");
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleFile = (e) => setPhotoFile(e.target.files[0]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.keys(form).forEach((k) => {
        if (k !== "photo" && k !== "created_at")
          fd.append(k, form[k] || "");
      });
      if (photoFile) fd.append("photo", photoFile);

      await api.put(`/employees/${id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Employee updated");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="edit-employee">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={() => navigate(-1)}>
           <span className="arrowadd">&#10094;</span>
        </button>
        <h2 className="title12">Edit Employee Details</h2>
      </div>

      {/* Tab */}
      <div className="tab12">
        <FaUser className="tab-icon" />
        <span>Personal Information</span>
      </div>

      {/* Form */}
      <form onSubmit={submit} className="form1">
        {/* Photo */}
        <div className="photo-box12">
          {form.photo ? (
            <div className="photo-wrapper">
              <img
                src={`http://localhost:5000/uploads/${form.photo}`}
                alt="employee"
                className="photo"
              />
              <label className="photo-edit">
                <FaCamera />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  hidden
                />
              </label>
            </div>
          ) : (
            <div className="photo placeholder">No Photo</div>
          )}
        </div>

        {/* Name */}
        <div className="field">
          <label>Name*</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Employee ID */}
        <div className="field">
          <label>Employee ID*</label>
          <input
            name="employee_id"
            value={form.employee_id}
            onChange={handleChange}
            required
          />
        </div>

        {/* Department */}
        <div className="field">
          <label>Department*</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Design">Design</option>
            <option value="Development">Development</option>
            <option value="HR">HR</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        {/* Designation */}
        <div className="field">
          <label>Designation*</label>
          <select
            name="designation"
            value={form.designation}
            onChange={handleChange}
            required
          >
            <option value="">Select Designation</option>
            <option value="Design Lead">Design Lead</option>
            <option value="Software Engineer">Software Engineer</option>
            <option value="Project Manager">Project Manager</option>
            <option value="HR Manager">HR Manager</option>
          </select>
        </div>

        {/* Project */}
        <div className="field">
          <label>Project</label>
          <input
            name="project"
            value={form.project}
            onChange={handleChange}
          />
        </div>

        {/* Type */}
        <div className="field">
          <label>Type*</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Office">Office</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        {/* Status */}
        <div className="field">
          <label>Status*</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            <option value="Permanent">Permanent</option>
            <option value="Contract">Contract</option>
            <option value="Intern">Intern</option>
          </select>
        </div>

        {/* Actions */}
        <div className="actions">
          <button
            type="button"
            className="btn cancel"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button type="submit" className="btn update">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
