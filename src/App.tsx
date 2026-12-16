import { SyntheticEvent, useState } from 'react';
import { getStudents, saveStudent, Student } from './api';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [age, setAge] = useState('');

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [students, setStudents] = useState<Student[] | null>(null);
  const [loadingList, setLoadingList] = useState(false);

  async function loadStudents() {
    setLoadingList(true);
    setError('');
    try {
      setStudents(await getStudents());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load students');
    } finally {
      setLoadingList(false);
    }
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setError('');

    const ageNumber = Number(age);
    if (!name.trim() || !className.trim()) {
      setError('Name and Class are required.');
      return;
    }
    if (!Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 150) {
      setError('Age must be a whole number between 1 and 150.');
      return;
    }

    setSaving(true);
    try {
      await saveStudent({ name: name.trim(), className: className.trim(), age: ageNumber });
      setName('');
      setClassName('');
      setAge('');
      setMessage('Student Data Saved!');
      // Keep the table current if it is already showing.
      if (students !== null) {
        setStudents(await getStudents());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save student data');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page">
      <div className="card">
        <h1>Student Management</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="class">Class:</label>
          <input
            id="class"
            type="text"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />

          <label htmlFor="age">Age:</label>
          <input
            id="age"
            type="number"
            min={1}
            max={150}
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Student Data'}
          </button>
        </form>

        {message && <p className="status success">{message}</p>}
        {error && <p className="status error" role="alert">{error}</p>}

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadStudents}
          disabled={loadingList}
        >
          {loadingList ? 'Loading...' : 'View all Students'}
        </button>

        {students !== null && (
          <div className="table-wrapper">
            {students.length === 0 ? (
              <p className="status">No students yet.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Age</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.studentId}>
                      <td>{s.studentId}</td>
                      <td>{s.name}</td>
                      <td>{s.className}</td>
                      <td>{s.age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
