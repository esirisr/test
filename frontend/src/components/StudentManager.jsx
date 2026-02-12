import React, { useState, useEffect } from 'react';

function StudentManager() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

    const fetchStudents = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/students`);
            const data = await res.json();
            setStudents(data);
        } catch (e) { console.error("Backend unreachable"); }
    };

    const addStudent = async () => {
        await fetch(`${API_BASE}/api/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, grade: 'at' }) // 'at' = fairy/a
        });
        setName('');
        fetchStudents();
    };

    useEffect(() => { fetchStudents(); }, []);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Registry (Agent 377 266)</h1>
            <input 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="Student Name" 
            />
            <button onClick={addStudent}>Add Student</button>
            <hr />
            <ul>
                {students.map(s => (
                    <li key={s._id}>{s.name} - Grade: {s.grade}</li>
                ))}
            </ul>
        </div>
    );
}
export default StudentManager;