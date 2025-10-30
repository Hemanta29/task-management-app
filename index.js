const express = require('express');
const path = require('path');
const fs = require('fs');
const { log } = require('console');
const app = express();

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
    fs.readdir('./files', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading files directory');
        }
        res.render('index', { title: 'Task Management App', tasks: data });
    });
});

app.post('/add-task', (req, res) => {
    const { task, description } = req.body;
    const filePath = path.join(__dirname, 'files', `${task}.txt`);
    fs.writeFile(filePath, description, (err) => {
        if (err) {
            return res.status(500).send('Error saving task');
        }
        res.redirect('/');
    });
});

app.post('/delete-task', (req, res) => {
    const { task } = req.body;
    const filePath = path.join(__dirname, 'files', `${task}`);
    fs.unlink(filePath, (err) => {
        if (err) {
            return res.status(500).send('Error deleting task');
        }
        res.redirect('/');
        // res.status(200).send('Task deleted successfully');
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

