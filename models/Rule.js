const mongoose = require("mongoose")

const ruleSchema = new mongoose.Schema({
    name: String,
    threshold: Number,
    score: Number,
    enabled: Boolean
})

module.exports = mongoose.model(
    "Rule",
    ruleSchema
)