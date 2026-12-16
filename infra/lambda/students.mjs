// Lambda handler for the Student API.
// Routes (configured in template.yaml):
//   POST /students  -> create a student
//   GET  /students  -> list all students
//
// Runtime: Node.js 20. The AWS SDK v3 is preinstalled in the Lambda runtime,
// so there is no package.json or node_modules to bundle.

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

const STUDENTS_TABLE = process.env.STUDENTS_TABLE;
const COUNTERS_TABLE = process.env.COUNTERS_TABLE;

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  },
  body: JSON.stringify(body),
});

// Atomically increments a counter item and returns the new value.
// ADD creates the item on first use, so the first student gets ID 1.
async function nextStudentId() {
  const { Attributes } = await ddb.send(
    new UpdateCommand({
      TableName: COUNTERS_TABLE,
      Key: { counterName: 'studentId' },
      UpdateExpression: 'ADD currentValue :inc',
      ExpressionAttributeValues: { ':inc': 1 },
      ReturnValues: 'UPDATED_NEW',
    })
  );
  return Attributes.currentValue;
}

function parseStudent(rawBody) {
  let data;
  try {
    data = JSON.parse(rawBody ?? '{}');
  } catch {
    return { error: 'Request body must be valid JSON.' };
  }

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const className = typeof data.className === 'string' ? data.className.trim() : '';
  const age = Number(data.age);

  if (!name) return { error: 'name is required.' };
  if (!className) return { error: 'className is required.' };
  if (!Number.isInteger(age) || age < 1 || age > 150) {
    return { error: 'age must be a whole number between 1 and 150.' };
  }
  return { value: { name, className, age } };
}

async function createStudent(event) {
  const parsed = parseStudent(event.body);
  if (parsed.error) {
    return json(400, { message: parsed.error });
  }

  const student = {
    studentId: await nextStudentId(),
    ...parsed.value,
    createdAt: new Date().toISOString(),
  };

  await ddb.send(new PutCommand({ TableName: STUDENTS_TABLE, Item: student }));
  return json(201, student);
}

async function listStudents() {
  // Scan reads the whole table. Fine for learning and small data sets;
  // for large tables you would design a query-friendly key instead.
  const students = [];
  let lastKey;
  do {
    const page = await ddb.send(
      new ScanCommand({ TableName: STUDENTS_TABLE, ExclusiveStartKey: lastKey })
    );
    students.push(...(page.Items ?? []));
    lastKey = page.LastEvaluatedKey;
  } while (lastKey);

  students.sort((a, b) => a.studentId - b.studentId);
  return json(200, { students });
}

export const handler = async (event) => {
  console.log('Request', event.routeKey);
  try {
    switch (event.routeKey) {
      case 'POST /students':
        return await createStudent(event);
      case 'GET /students':
        return await listStudents();
      default:
        return json(404, { message: 'Route not found.' });
    }
  } catch (err) {
    console.error(err);
    return json(500, { message: 'Something went wrong on the server.' });
  }
};
