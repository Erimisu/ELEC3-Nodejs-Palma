// Name: ERICKA JOY C. PALMA
// Section: IV-BSIT-B
// Activity: N4 - Basic HTTP Server
// Date: December 2026

// import built-in HTTP module
const http = require('http');

// creates HTTP server (request and response)
const server = http.createServer((req, res) => {

    //check the requested URL
    const url = req.url;

    // home page
    if (url === '/') {

        res.statusCode = 200; //  means the page successfully found
        res.setHeader('Content-Type', 'text/html');

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Home Page</title>
            </head>
            <body>
                <h1>Hello! My name is Ericka Joy Palma</h1>
                <p>Year & Section: IV-BSIT-B</p>
                <p>Course: ELEC 3 - Nodejs </p>
                <p>This is my Basic HTTP Server activity using Node.js.</p>
            </body>
            </html>
        `);

    }

    // about page
    else if (url === '/about') {

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About Me</title>
            </head>
            <body>
                <h1>About Me</h1>
                <p>My name is Ericka Joy Cacatian Palma, currently fourth-year BSIT student from IV-BSIT-B.</p>
                <p>I enjoy slow mornings, good coffee, and my playlist.</p>
            </body>
            </html>
        `);

    }

    // contact page
    else if (url === '/contact') {

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Contact Page</title>
            </head>
            <body>
                <h1>Contact Me</h1>
                <p>Phone Number: 0993 893 6748</p>
                <p>Email Address: 23ln5707ms@psu.edu.ph.</p>
            </body>
            </html>
        `);

    }

    // page not found
    else {

        res.statusCode = 404; // 404 means the requested page doesn't exist
        res.setHeader('Content-Type', 'text/html');

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>404 - Page Not Found</title>
            </head>
            <body>
                <h1>404 - Page Not Found</h1>
                <p>Sorry, the page you are looking for does not exist.</p>
            </body>
            </html>
        `);

    }

});

// Start the server on port 8000
server.listen(8000, () => {
    console.log('HTTP Server is running at http://localhost:8000');
    console.log('Created by: Ericka Joy C. Palma - IV-BSIT-B');
});

// HTTP server : program that receives requests from a browser/client and sends back responses.


// Imported the built-in module http using require(), to allows me to create HTTP server.
// createServer() method has two parameters, for request and response
// The conditional statements checks ano ung nirequest ni user na url, if home page, about page, or contact page,
// else statement handles urls na hindi nagm-match sa available routes.
// The status code tells the browser if the request was successful;
// 200 means the page is found, and 404 means the page doesn't exist.
// res.end() method sends the response sa browser.