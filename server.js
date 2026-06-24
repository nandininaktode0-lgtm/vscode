const express = require('express');

const app = express();

const PORT = 3000;

// Home Route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to My MERN Server!</h1><p>The server is running on Day 3.</p>');
});

// About Route
app.get('/about', (req, res) => {
    res.send('<h1>About Page</h1><p>This server is built with Node.js and Express.js</p>');
});

// Students Route
app.get('/students', (req, res) => {
    res.send('<h1>Students</h1><p>This page will show student data later!</p>');
});

// Contact Route
app.get('/contact', (req, res) => {
    res.send(`
        <h1>Contact Us</h1>
        <p>Name: Nandini Naktode</p>
        <p>Email: nandini123@example.com</p>
        <p>College: Your College Name</p>
    `);
});

// Courses Route
app.get('/courses', (req, res) => {
    res.send(`
        <h1>My Courses</h1>
        <ul>
            <li>Web Development</li>
            <li>Database Management System</li>
            <li>Computer Networks</li>
            <li>Operating Systems</li>
        </ul>
    `);
});

// Dynamic Welcome Route
app.get('/welcome/:name', (req, res) => {
    const name = req.params.name;
    res.send(`<h1>Welcome, ${name}!</h1>`);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Press Ctrl + C to stop the server');
});