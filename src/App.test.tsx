import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import * as api from './api';

jest.mock('./api');

const mockedApi = api as jest.Mocked<typeof api>;

beforeEach(() => {
  jest.resetAllMocks();
});

test('saves a student and shows the success message', async () => {
  mockedApi.saveStudent.mockResolvedValue({
    studentId: 1,
    name: 'xyz',
    className: 'B',
    age: 21,
  });
  render(<App />);

  await userEvent.type(screen.getByLabelText('Name:'), 'xyz');
  await userEvent.type(screen.getByLabelText('Class:'), 'B');
  await userEvent.type(screen.getByLabelText('Age:'), '21');
  await userEvent.click(screen.getByRole('button', { name: 'Save Student Data' }));

  expect(await screen.findByText('Student Data Saved!')).toBeInTheDocument();
  expect(mockedApi.saveStudent).toHaveBeenCalledWith({
    name: 'xyz',
    className: 'B',
    age: 21,
  });
  expect(screen.getByLabelText('Name:')).toHaveValue('');
});

test('rejects an invalid age without calling the API', async () => {
  render(<App />);

  await userEvent.type(screen.getByLabelText('Name:'), 'xyz');
  await userEvent.type(screen.getByLabelText('Class:'), 'B');
  await userEvent.type(screen.getByLabelText('Age:'), '0');
  await userEvent.click(screen.getByRole('button', { name: 'Save Student Data' }));

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Age must be a whole number between 1 and 150.'
  );
  expect(mockedApi.saveStudent).not.toHaveBeenCalled();
});

test('lists all students in a table', async () => {
  mockedApi.getStudents.mockResolvedValue([
    { studentId: 2, name: 'xyz', className: 'B', age: 21 },
  ]);
  render(<App />);

  await userEvent.click(screen.getByRole('button', { name: 'View all Students' }));

  const table = await screen.findByRole('table');
  await waitFor(() => expect(table).toBeInTheDocument());
  expect(screen.getByRole('columnheader', { name: 'Student ID' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: '2' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: 'xyz' })).toBeInTheDocument();
});

test('shows an error when the API fails', async () => {
  mockedApi.getStudents.mockRejectedValue(new Error('Network down'));
  render(<App />);

  await userEvent.click(screen.getByRole('button', { name: 'View all Students' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
});
