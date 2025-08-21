import React, { useEffect, useState } from "react";
import axios from "axios";

function Crud() {

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/students";

  // Fetch students
  const fetchStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }
    setForm({ name: "", age: "" });
    fetchStudents();
  };

  // Edit student
  const handleEdit = (student) => {
    setForm({ name: student.name, age: student.age });
    setEditId(student.id);
  };

  // Delete student
  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this student?");
  if (confirmDelete) {
    try {
      await axios.delete(`${API}/${id}`);
      
      fetchStudents();
    } catch (err) {
      
      console.error(err);
    }
  }
};


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
          📚 Student Management
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-3 mb-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={form.name}
            onChange={handleChange}
            required
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            value={form.age}
            onChange={handleChange}
            required
            className="w-32 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* Student List */}
        <h3 className="text-lg font-semibold mb-3">Student List</h3>
        <ul className="space-y-3">
          {students.map((student) => (
            <li
              key={student.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
            >
              <span className="font-medium">
                {student.name}{" "}
                <span className="text-gray-500">({student.age} yrs)</span>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(student)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(student.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


export default Crud;