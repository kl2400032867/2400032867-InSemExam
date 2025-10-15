import React from 'react'
import { useState, useMemo } from 'react';

function AttendanceTracker() {
    const [count, setCount] = useState(0);
    const initialStudents = [
  { id: 101, name: 'Alex Johnson', isPresent: false },
  { id: 102, name: 'Bella Cruz', isPresent: false },
  { id: 103, name: 'Caleb Davies', isPresent: false },
  { id: 104, name: 'Dana Evans', isPresent: false },
];
  const [students, setStudents] = useState(initialStudents);

  const presentCount = useMemo(() => {
    return students.filter(student => student.isPresent).length;
  }, [students]);

  const handleAttendanceChange = (studentId) => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent }
          : student
      )
    );
  };

  return (
    <div className="attendance-tracker" style={{ maxWidth: '450px', margin: '20px auto', padding: '20px', border: '2px solid #ddd', borderRadius: '10px', background: '#fafafa' }}>
      <h2 className='hello'>Faculty Attendance Tracker Tool</h2>

      <div className="attendance-summary" style={{ marginBottom: '15px' }}>
        <p>Total Students Enrolled: <strong>{students.length}</strong></p>
        <p>
          Students Present: <strong>{presentCount}</strong>
          <span style={{ marginLeft: '10px', color: 'green', fontWeight: 'bold' }}>
            ({((presentCount / students.length) * 100).toFixed(0)}%)
          </span>
        </p>
      </div>

      <hr />

      <ul className="student-list" style={{ padding: 0 }}>
        {students.map(student => (
          <li key={student.id} style={{ listStyle: 'none', margin: '10px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleAttendanceChange(student.id)}
              />
              <span style={{ fontWeight: student.isPresent ? 'bold' : 'normal' }}>
                {student.name}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AttendanceTracker;
