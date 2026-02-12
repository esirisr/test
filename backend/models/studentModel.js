const mongoose = require('mongoose');
module.exports = mongoose.model('Student', new mongoose.Schema({name: String, grade: {type: String, default: 'at'}}));