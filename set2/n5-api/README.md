# N5: REST-style API
**Name:** ERICKA JOY C. PALMA  
**Section:** IV-BSIT-B  
**Course:** Elective 3 – JavaScript  
**Activity:** N5 – REST-style API  
**Date:** December 2026

## Description

This activity demonstrates how to create a REST-style API using Node.js. It allows users to perform CRUD operations (Create, Read, Update, and Delete) on student records using HTTP methods and JSON data.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates a student's information |
| DELETE | `/api/students/:id` | Deletes a student |

## Testing

The API was tested using Postman to verify the following operations:

- GET – Retrieve all student records.
- GET by ID – Retrieve a specific student.
- POST – Add a new student.
- PUT – Update an existing student's information.
- DELETE – Remove a student record.
