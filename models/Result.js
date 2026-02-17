const mongoose = require("mongoose");

const ResultSchema = new mongoose.Schema({

    tech: Number,
    creative: Number,
    social: Number,

    primaryCareer: String,
    confidence: String,

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Result", ResultSchema);
