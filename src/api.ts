// Thin client for the Student API (API Gateway -> Lambda -> DynamoDB).
// The base URL comes from REACT_APP_API_URL (see .env.example).

export interface Student {
  studentId: number;
  name: string;
  className: string;
  age: number;
}

export interface NewStudent {
  name: string;
  className: string;
  age: number;
}

const API_URL = (process.env.REACT_APP_API_URL ?? '').replace(/\/$/, '');

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new Error('REACT_APP_API_URL is not set. Copy .env.example to .env.local.');
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message ?? `Request failed with status ${response.status}`);
  }
  return payload as T;
}

export function saveStudent(student: NewStudent): Promise<Student> {
  return request<Student>('/students', {
    method: 'POST',
    body: JSON.stringify(student),
  });
}

export async function getStudents(): Promise<Student[]> {
  const payload = await request<{ students: Student[] }>('/students');
  return payload.students;
}
