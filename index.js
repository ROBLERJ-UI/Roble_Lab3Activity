const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


const items = ['Apple', 'Banana', 'Orange'];



app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. Get Items Route
app.get('/items', (req, res) => {
    res.json(items);
});

// 3. Post Items Route
app.post('/items', (req, res) => {
    const newItem = req.body.item;
    if (newItem) {
        items.push(newItem);
    }
    res.json(items);
});

app.listen(port, () => {
    console.log(`Server is LIVE at http://localhost:${port}`);
    console.log(`Looking for files in: ${path.join(__dirname, 'public')}`);
});