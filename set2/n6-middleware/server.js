// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N6: Middleware and API Testing
// Date: December 2026




// import built-in HTTP module
const http = require('http');


// Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    // gets current date/time, what method ang ni-request (hal. get or post), and which api url was accessed
    console.log(
        `[${dateTime}] ${req.method} ${req.url}`
    );

    next(); //calls the next function
}

// JSON Middleware : this formats the request inot json
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');

    next();
}

// Middleware execution
function runMiddlewares(req, res, finalHandler) {
    const middlewares = [
        loggerMiddleware,
        jsonMiddleware
    ];

    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index];

            index++;

            middleware(req, res, next);
        } else {
            finalHandler(req, res);
        }
    }

    next();
}



// student array
let students = [
    {
        id: 1,
        name: 'Ericka Joy Palma',
        course: 'BSIT',
        yearLevel: 4
    },
    {
        id: 2,
        name: 'Lana Del Rey',
        course: 'BSIT',
        yearLevel: 3
    },
    {
        id: 3,
        name: 'Mai Palma',
        course: 'BSCS',
        yearLevel: 2
    }
];

// auto assign the next available ID. already created 3 student, so next is  +4
let nextId = 4;

// Function responsible for sending JSON responses
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);

    res.end(JSON.stringify(data, null, 2));
}

// Function for reading the json request
function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => { //receives incoming data
            body += chunk; // collect
        });

        req.on('end', () => { // after mareceived, json text converts into JavaScript Object and returned this
            try {
                const data = JSON.parse(body);
                resolve(data);
            } catch (error) { //if json in invalid
                reject(new Error('Invalid JSON request body.'));
            }
        });

        req.on('error', (error) => {
            reject(error);
        });
    });
}

// create the HTTP server
const server = http.createServer((req, res) => {

    runMiddlewares(req, res, async () => {

        // Get the requested URL and HTTP method
        const url = new URL(req.url, 'http://localhost:8000');
        const pathname = url.pathname;
        const method = req.method; //get, post, put, or delete

        // main students endpoint or url
        const studentsEndpoint = '/api/students';

        // GET: Retrieve all students
        if (pathname === studentsEndpoint && method === 'GET') {

            sendJSON(res, 200, students);

        }

        // POST: Add new student
        else if (pathname === studentsEndpoint && method === 'POST') {

            try {
                const newStudent = await getRequestBody(req); // read the information na senend...
                if (
                    typeof newStudent.name !== 'string' ||
                    !newStudent.name.trim() ||
                    typeof newStudent.course !== 'string' ||
                    !newStudent.course.trim() ||
                    !Number.isInteger(newStudent.yearLevel) ||
                    newStudent.yearLevel < 1
                ) {
                    return sendJSON(res, 400, {
                        message: 'Please provide a valid name, course, and yearLevel.'
                    });
                }

                // Create a new student record
                const student = {
                    id: nextId++,
                    name: newStudent.name.trim(),
                    course: newStudent.course.trim(),
                    yearLevel: newStudent.yearLevel
                };

                students.push(student);

                // Return the newly created student
                sendJSON(res, 201, {
                    message: 'Student added successfully.',
                    student: student
                });

            } catch (error) {
                sendJSON(res, 400, {
                    message: error.message
                });
            }

        }

        // GET: Retrieve one student by ID
        else if (pathname.startsWith(studentsEndpoint + '/') && method === 'GET') {

            const id = Number(pathname.split('/')[3]);

            const student = students.find(student => student.id === id);

            if (student) {
                sendJSON(res, 200, student);
            } else {
                sendJSON(res, 404, {
                    message: 'Student not found.'
                });
            }

        }

        // PUT: Update an existing student
        else if (pathname.startsWith(studentsEndpoint + '/') && method === 'PUT') {

            const id = Number(pathname.split('/')[3]);

            const student = students.find(student => student.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: 'Student not found.'
                });
            }

            try {
                const updatedData = await getRequestBody(req);

                // validate updated information
                if (
                    typeof updatedData.name !== 'string' ||
                    !updatedData.name.trim() ||
                    typeof updatedData.course !== 'string' ||
                    !updatedData.course.trim() ||
                    !Number.isInteger(updatedData.yearLevel) ||
                    updatedData.yearLevel < 1
                ) {
                    return sendJSON(res, 400, {
                        message: 'Please provide a valid name, course, and yearLevel.'
                    });
                }

                // update the student information
                student.name = updatedData.name.trim();
                student.course = updatedData.course.trim();
                student.yearLevel = updatedData.yearLevel;

                sendJSON(res, 200, {
                    message: 'Student updated successfully.',
                    student: student
                });

            } catch (error) {
                sendJSON(res, 400, {
                    message: error.message
                });
            }

        }

        // DELETE: Remove a student by ID
        else if (pathname.startsWith(studentsEndpoint + '/') && method === 'DELETE') {

            const id = Number(pathname.split('/')[3]);

            const studentIndex = students.findIndex( //find that student sa array
                student => student.id === id
            );

            if (studentIndex === -1) {
                return sendJSON(res, 404, {
                    message: 'Student not found.'
                });
            }

            // Remove the student from the array
            const deletedStudent = students.splice(studentIndex, 1)[0];

            sendJSON(res, 200, {
                message: 'Student deleted successfully.',
                student: deletedStudent
            });

        }

        // handle unknown endpoints/urls
        else {
            sendJSON(res, 404, {
                message: 'Endpoint not found.'
            });
        }

    }); // End of runMiddlewares

}); // End of http.createServer

// Start the server on port 8000
server.listen(8000, () => {
    console.log('Student API is running at http://localhost:8000');
    console.log('Created by: Ericka Joy C. Palma - IV-BSIT-B');
});

// POST : automatically assigns an ID to new students.
// PUT : replaces the student's name, course, and year level.
// DELETE : removes the record from the array.
// Invalid json or missing/invalid student information receives a 400 response.
// Unknown endpoints/urls and nonexistent student IDs receive a 404 response.