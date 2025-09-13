// Function to show different sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// Code Analysis Function
function analyzeCode() {
    const code = document.getElementById('codeInput').value;
    const resultDiv = document.getElementById('analysisResult');

    if (!code.trim()) {
        resultDiv.innerHTML = '<p>Please enter some code to analyze.</p>';
        return;
    }

    // Simulate AI analysis
    let analysis = '<h3>Code Analysis:</h3>';
    analysis += '<p><strong>Language:</strong> Detected as JavaScript</p>';
    analysis += '<p><strong>Structure:</strong> The code appears to be a simple function.</p>';
    analysis += '<p><strong>Explanation:</strong> This code defines a function that takes parameters and performs operations.</p>';
    analysis += '<p><strong>Suggestions:</strong> Consider adding error handling and comments for better readability.</p>';

    resultDiv.innerHTML = analysis;
}

// Debugging Function
function debugCode() {
    const code = document.getElementById('debugCodeInput').value;
    const resultDiv = document.getElementById('debugResult');

    if (!code.trim()) {
        resultDiv.innerHTML = '<p>Please enter some code to debug.</p>';
        return;
    }

    // Simulate error detection
    let debugResult = '<h3>Debugging Results:</h3>';
    debugResult += '<p><strong>Errors Detected:</strong></p>';
    debugResult += '<ul>';
    debugResult += '<li>Missing semicolon on line 5</li>';
    debugResult += '<li>Undefined variable "x" on line 8</li>';
    debugResult += '</ul>';
    debugResult += '<p><strong>Suggestions:</strong></p>';
    debugResult += '<ul>';
    debugResult += '<li>Add semicolon after the statement</li>';
    debugResult += '<li>Declare variable "x" before using it</li>';
    debugResult += '</ul>';

    resultDiv.innerHTML = debugResult;
}

// Exercise Generation Function
function generateExercise() {
    const difficulty = document.getElementById('difficulty').value;
    const resultDiv = document.getElementById('exerciseResult');

    let exercise = '<h3>Generated Exercise (' + difficulty + '):</h3>';

    if (difficulty === 'beginner') {
        exercise += '<p><strong>Task:</strong> Write a function that takes two numbers as parameters and returns their sum.</p>';
        exercise += '<p><strong>Example:</strong> sum(2, 3) should return 5</p>';
    } else if (difficulty === 'intermediate') {
        exercise += '<p><strong>Task:</strong> Create a function that reverses a string without using built-in reverse methods.</p>';
        exercise += '<p><strong>Example:</strong> reverseString("hello") should return "olleh"</p>';
    } else {
        exercise += '<p><strong>Task:</strong> Implement a binary search algorithm for a sorted array.</p>';
        exercise += '<p><strong>Example:</strong> binarySearch([1,2,3,4,5], 3) should return 2 (index)</p>';
    }

    exercise += '<textarea placeholder="Write your solution here..."></textarea>';
    exercise += '<button>Check Solution</button>';

    resultDiv.innerHTML = exercise;
}

// Tutorial Function
function startTutorial() {
    const topic = document.getElementById('tutorialTopic').value;
    const contentDiv = document.getElementById('tutorialContent');

    let tutorial = '<h3>Tutorial: ' + topic.replace(/\b\w/g, l => l.toUpperCase()) + '</h3>';

    if (topic === 'variables') {
        tutorial += '<p><strong>Step 1:</strong> Variables are containers for storing data values.</p>';
        tutorial += '<p><strong>Step 2:</strong> In JavaScript, you declare variables using var, let, or const.</p>';
        tutorial += '<p><strong>Step 3:</strong> Example: let name = "John"; console.log(name);</p>';
        tutorial += '<p><strong>Step 4:</strong> Try declaring your own variable in the code editor.</p>';
    } else if (topic === 'loops') {
        tutorial += '<p><strong>Step 1:</strong> Loops are used to execute a block of code repeatedly.</p>';
        tutorial += '<p><strong>Step 2:</strong> Common loops: for, while, do-while.</p>';
        tutorial += '<p><strong>Step 3:</strong> Example: for(let i = 0; i < 5; i++) { console.log(i); }</p>';
        tutorial += '<p><strong>Step 4:</strong> Practice writing a loop that prints numbers 1 to 10.</p>';
    } else if (topic === 'functions') {
        tutorial += '<p><strong>Step 1:</strong> Functions are blocks of code designed to perform a particular task.</p>';
        tutorial += '<p><strong>Step 2:</strong> Declare with function keyword or arrow syntax.</p>';
        tutorial += '<p><strong>Step 3:</strong> Example: function greet(name) { return "Hello " + name; }</p>';
        tutorial += '<p><strong>Step 4:</strong> Create a function that calculates the area of a rectangle.</p>';
    } else if (topic === 'debugging') {
        tutorial += '<p><strong>Step 1:</strong> Debugging is the process of finding and fixing errors in code.</p>';
        tutorial += '<p><strong>Step 2:</strong> Use console.log() to check variable values.</p>';
        tutorial += '<p><strong>Step 3:</strong> Check for syntax errors, logic errors, and runtime errors.</p>';
        tutorial += '<p><strong>Step 4:</strong> Practice debugging a simple program with intentional errors.</p>';
    }

    contentDiv.innerHTML = tutorial;
}

// Initialize the first section as active
document.addEventListener('DOMContentLoaded', function() {
    showSection('analysis');
});
