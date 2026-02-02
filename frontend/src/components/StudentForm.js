
import React, { useState, useEffect } from "react";

export default function StudentForm({ onSave, editingStudent, clearEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
    }
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, email });
    setName(""); setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
      <button type="submit">{editingStudent ? "Update" : "Add"}</button>
      {editingStudent && <button onClick={clearEdit}>Cancel</button>}
    </form>
  );
}
