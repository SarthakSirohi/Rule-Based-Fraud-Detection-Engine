const mongoose = require("mongoose")

const alertSchema = new mongoose.Schema({
    transactionId: String,
    riskScore: Number,
    reasons: [String]
},
{
    timestamps: true
}
)

module.exports = mongoose.model("Alert", alertSchema)