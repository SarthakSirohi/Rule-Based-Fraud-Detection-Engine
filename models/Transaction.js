const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    userId: String,
    amountId: Number,
    country: String,
    deviceId: String,

    riskScore: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        default: "APPROVED"
    },

    reasons: [String]
},
{
    timestamps: true
}
)

module.exports = mongoose.model(
    "Transaction", transactionSchema
)