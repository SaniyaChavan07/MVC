
import React, { useEffect, useState } from "react";
import { fetchStudents, createStudent, updateStudent, deleteStudent } from "./api/studentApi";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Pagination from "./components/Pagination";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => { loadStudents(); }, [page, search]);

  const loadStudents = async () => {
    const data = await fetchStudents({ page, per_page: 5, search });
    setStudents(data.students);
    setPages(data.pages);
  };

  const handleSave = async (student) => {
    editingStudent ? await updateStudent(editingStudent.id, student) : await createStudent(student);
    setEditingStudent(null);
    loadStudents();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Management</h2>
      <StudentForm onSave={handleSave} editingStudent={editingStudent} clearEdit={() => setEditingStudent(null)} />
      <input placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} />
      <StudentTable students={students} onEdit={setEditingStudent} onDelete={async id => { await deleteStudent(id); loadStudents(); }} />
      <Pagination page={page} pages={pages} setPage={setPage} />
    </div>
  );
}

export default App;
