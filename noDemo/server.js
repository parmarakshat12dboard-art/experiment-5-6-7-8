const http = require('http'); // Import the HTTP module

const server = http.createServer((req, res) => {
    //     console.log('Someone visited the server');
    //     res.writeHead(200, { 'Content-Type': 'text/plain' });
    //     res.end('Hello from my first server\n');
    // });

    if (req.url === '/api/users' && req.method === 'GET') {
        // Handles GET request to /api/users
        const users = [
            { id: 1, name: 'Alice' },
            { id: 2, name: 'Bob' },
            { id: 3, name: 'Charlie' }
        ];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(users));
    } 
    else if (req.url === '/') {
        // Handles request to root route
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello from my first server\n');
    } 
    else {
        // Handles any unknown route
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

// const PORT = 3000;

// server.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
