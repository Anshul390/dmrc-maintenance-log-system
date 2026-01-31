const express = require('express');
const cors = require('cors');
const path = require('path');
const logRoutes = require("./routes/logRoute");

const app = express();

// --- EJS CONFIGURATION ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(cors());

// --- ROUTE TO RENDER THE PAGE ---
app.get('/', (req, res) => {
    // We can pass data to the EJS file here
    res.render('index', { 
        title: "DMRC Official Portal", 
        adminName: "Anshul" 
    });
});

app.use('/api/logs', logRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running with EJS on port ${PORT}`);
});