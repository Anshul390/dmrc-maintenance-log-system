const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    componentName: String,
    status: String,
    stationName: String,
    metroLine: String,
    timestamp: String
});
const logs = mongoose.model('Log', LogSchema);
module.exports = logs;