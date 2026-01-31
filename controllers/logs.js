const Log = require('../models/logs');

// Logic for creating a new ticket
exports.createLog = async (req, res) => {
    try {
        const { line, station, componentName, status } = req.body;
        
        const now = new Date();
        const timestamp = now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

        const newLog = new Log({
            line,
            station,
            componentName,
            status,
            timestamp
        });

        // await newLog.save(); // Uncomment when DB is ready
        
        console.log(`[CONTROLLER] Processing ticket for ${station}`);
        
        res.status(201).json({ 
            message: "Ticket created successfully", 
            data: newLog 
        });
    } catch (error) {
        res.status(500).json({ error: "Controller Error" });
    }
};