const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint for code analysis (simulated AI)
app.post('/api/analyze', express.json(), (req, res) => {
    const code = req.body.code;
    // Simulate AI analysis
    const analysis = {
        language: 'JavaScript',
        structure: 'Function definition',
        explanation: 'This code defines a reusable block of code.',
        suggestions: ['Add JSDoc comments', 'Use const for constants']
    };
    res.json(analysis);
});

// API endpoint for debugging
app.post('/api/debug', express.json(), (req, res) => {
    const code = req.body.code;
    // Simulate error detection
    const errors = [
        { line: 5, message: 'Missing semicolon' },
        { line: 10, message: 'Variable not declared' }
    ];
    res.json({ errors });
});

// API endpoint for exercise generation
app.get('/api/exercise/:difficulty', (req, res) => {
    const difficulty = req.params.difficulty;
    let exercise = {};
    if (difficulty === 'beginner') {
        exercise = {
            task: 'Write a function to add two numbers',
            example: 'add(2, 3) => 5'
        };
    } else if (difficulty === 'intermediate') {
        exercise = {
            task: 'Implement string reversal',
            example: 'reverse("abc") => "cba"'
        };
    } else {
        exercise = {
            task: 'Create a binary search function',
            example: 'binarySearch([1,2,3], 2) => 1'
        };
    }
    res.json(exercise);
});

app.listen(port, () => {
    console.log(`AI Code Learning Platform running at http://localhost:${port}`);
});
