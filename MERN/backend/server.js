const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


let items = [
    { id: 1, title: 'Learn MERN Stack', completed: false },
    { id: 2, title: 'Build a CRUD App', completed: false }
];
let currentId = 3;


app.get('/api/items', (req, res) => {
    res.json(items);
});


app.get('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
});


app.post('/api/items', (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ message: 'Title is required' });
    }
    
    const newItem = {
        id: currentId++,
        title: req.body.title,
        completed: req.body.completed || false
    };
    
    items.push(newItem);
    res.status(201).json(newItem);
});


app.put('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ message: 'Item not found' });

    if (req.body.title !== undefined) item.title = req.body.title;
    if (req.body.completed !== undefined) item.completed = req.body.completed;

    res.json(item);
});


app.delete('/api/items/:id', (req, res) => {
    const itemIndex = items.findIndex(i => i.id === parseInt(req.params.id));
    if (itemIndex === -1) return res.status(404).json({ message: 'Item not found' });

    const deletedItem = items.splice(itemIndex, 1);
    res.json(deletedItem[0]);
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
