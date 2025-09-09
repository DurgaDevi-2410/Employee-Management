import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaCamera } from "react-icons/fa";
import api from "../api";
import "./AddEmployee.css";   // ✅ import CSS

export default function AddEmployee() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '', employee_id: '', department: '', designation: '', project: '', type: '', status: ''
    });
    const [photo, setPhoto] = useState(null);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
    const handleFile = e => setPhoto(e.target.files[0]);

    const submit = async (e) => {
        e.preventDefault();
        try {
            const fd = new FormData();
            Object.keys(form).forEach(k => fd.append(k, form[k]));
            if (photo) fd.append('photo', photo);

            await api.post('/employees', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
            alert('Employee added');
            navigate('/employee');
        } catch (err) {
            console.error(err);
            alert('Add failed');
        }
    };

    return (
        <div className="add-employee">
            {/* Header with back arrow */}
            <div className="header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <span className="arrowadd">&#10094;</span>
                </button>
                <h2 className="title">Add New Employee</h2>
            </div>

            {/* Tab */}
            <div className="tab">
                <FaUser className="icon" />
                <span>Personal Information</span>
            </div>

            <form onSubmit={submit} className="form">
                {/* Upload box */}
                <div className="upload-box">
                    <input type="file" accept="image/*" onChange={handleFile} />
                    <FaCamera className="icon1" />
                </div>

                {/* Name */}
                <div className="field name">
                    <label>Name*</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter name" />
                </div>

               {/* Employee ID */}
                <div className="field id">
                    <label>Employee ID*</label>
                    <input name="employee_id" value={form.employee_id} onChange={handleChange} required placeholder="Enter employee ID" />
                </div>

                {/* Department */}
                <div className="field">
                    <label>Department*</label>
                    <select name="department" value={form.department} onChange={handleChange} required>
                        <option value="">Select Department</option>
                        <option>HR</option>
                        <option>IT</option>
                        <option>Finance</option>
                        <option>Marketing</option>
                    </select>
                </div>

 
                {/* Designation */}
                <div className="field">
                    <label>Designation*</label>
                    <select name="designation" value={form.designation} onChange={handleChange} required>
                        <option value="">Select Designation</option>
                        <option>Manager</option>
                        <option>Team Lead</option>
                        <option>Software Engineer</option>
                        <option>Intern</option>
                    </select>
                </div>

                {/* Project */}
                <div className="field">
                    <label>Project</label>
                    <input name="project" value={form.project} onChange={handleChange} placeholder="Enter project" />
                </div>

                {/* Type */}
                <div className="field">
                    <label>Type*</label>
                    <select name="type" value={form.type} onChange={handleChange} required>
                        <option value="">Select Type</option>
                        <option>Full-Time</option>
                        <option>Part-Time</option>
                        <option>Contract</option>
                        <option>Intern</option>
                    </select>
                </div>

                {/* Status */}
                <div className="field">
                    <label>Status*</label>
                    <select name="status" value={form.status} onChange={handleChange} required>
                        <option value="">Select Status</option>
                        <option>Active</option>
                        <option>On Leave</option>
                        <option>Inactive</option>
                    </select>
                </div>

                {/* Actions */}
                <div className="actions">
                    <button type="button" className="btn cancel" onClick={() => navigate(-1)}>Cancel</button>
                    <button type="submit" className="btn confirm">Confirm</button>
                </div>
            </form>
        </div>
    );
}
