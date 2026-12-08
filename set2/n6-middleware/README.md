# N6: Middleware and API Testing

**Name:** ERICKA JOY C. PALMA  
**Section:** IV-BSIT-B  
**Course:** Elective 3 – JavaScript  
**Activity:** N6 – Middleware and API Testing  
**Date:** December 2026

## Description

This activity extends the N5 Student REST-style API by adding two custom middleware functions using Node.js. The logger middleware displays the HTTP method, URL, and date and time of every incoming request in the terminal. The JSON middleware sets the Content-Type header to application/json for API responses. Both middleware functions use `next()` to allow the request to continue to the route handler.

## Middleware Functions

1. **Logger Middleware** – Displays the request method, URL, and date and time in the terminal.
2. **JSON Middleware** – Sets the response Content-Type to application/json.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates a student's information |
| DELETE | `/api/students/:id` | Deletes a student |

## How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run the following command:

```bash
node set2/n6-middleware/server.js
```

4. The server will run at:

```text
http://localhost:8000
```

Keep the server running while testing the API.

## Testing

The API was tested using Postman to check all five endpoints:

- GET – Retrieve all student records.
- GET by ID – Retrieve a specific student.
- POST – Add a new student.
- PUT – Update an existing student's information.
- DELETE – Remove a student record.