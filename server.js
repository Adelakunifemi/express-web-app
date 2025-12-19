const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to check working hours (temporarily disabled for testing)
app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours(); // 0-23

    // Temporarily allow access at all times for testing
    if (true) {
        next(); // Allow access
    } else {
        res.send('<h1>Sorry, we are only available during working hours (Monday to Friday, 9 AM to 5 PM)</h1>');
    }
});

// Serve static files from the public folder
app.use(express.static('public'));

// Redirect root URL to home page
app.get('/', (req, res) => {
    res.redirect('/home.html');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:3000`);
});