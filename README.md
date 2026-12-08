# ELEC3-Nodejs-Palma

**Name:** ERICKA JOY C. PALMA  
**Section:** IV-BSIT-B  
**Course:** ELEC 3 – Nodejs

## Activities

### Set 1
**N1: Project Setup and Package Management**
- Description: Set up a Node.js project using npm.
- Commands:\
        cd set1\
        cd n1-setup\
        npm start

**N2: Modular Calculator**
- Description: Created a modular command-line calculator using separate JavaScript modules.
- Commands:\
        cd set1\
        cd n2-calculator\
        node index.js add 12 8\
        node index.js subtract 12 8\
        node index.js multiply 12 8\
        node index.js divide 12 4\
        node index.js average 10 20

**N3: File Manager with fs and path**
- Descripton: Created a command-line file manager using Node.js built-in fs and path modules.
- Commands:\
        cd set1\
        cd n3-file-manager\
        node index.js create notes.txt "Hello from Node.js"\
        node index.js read notes.txt\
        node index.js update notes.txt "Hello, kamusta ikaw."\
        node index.js list\
        node index.js delete notes.txt


### Set 2

**N4: Basic HTTP Server**
- Description: Created a basic HTTP server using Node.js built-in HTTP module.
- Commands:
  ```bash
  cd set2/n4-server
  node server.js
  ```

**N5: REST-style API**
- Description: Created a REST-style API that performs CRUD operations on student records using HTTP methods and JSON data.
- Commands:
  ```bash
  cd set2/n5-api
  node server.js
  ```

**N6: Middleware and API Testing**
- Description: Extended the N5 Student API by adding a custom logger middleware and JSON middleware. Tested the five API endpoints using Postman.
- Commands:
  ```bash
  cd set2/n6-middleware
  node server.js
  ```