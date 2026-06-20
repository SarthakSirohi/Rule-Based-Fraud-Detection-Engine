const mongoose = require("mongoose")

const Rule = require("./models/Rule")

mongoose.connect("mongoosedb://localhost:27017/fraud-detection")


async function seed(){
    await Rule.deleteMany({});
    await Rule.insertMany([
        {
            name: "HIGH_AMOUNT",
            threshold: 50000,
            score: 40,
            enabled: true
        },
        {
            name: "FOREIGN_COUNTRY",
            score: 30,
            enabled: true
        }
    ]);

    console.log("Rules Seeded")
}

seed();