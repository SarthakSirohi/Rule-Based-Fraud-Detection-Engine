const express =
    require("express");

const mongoose =
    require("mongoose");

const Transaction =
    require("./models/Transaction");

const Alert =
    require("./models/Alert");

const calculateRisk =
    require(
        "./services/fraudEngine"
    );

const app = express();

app.use(express.json());

mongoose.connect(
    "mongodb://localhost:27017/fraud-detection"
)
.then(() => {
    console.log(
        "MongoDB Connected"
    );
});


// CREATE TRANSACTION

app.post(
    "/transactions",
    async (req, res) => {

        const transaction =
            new Transaction(
                req.body
            );

        const result =
            await calculateRisk(
                transaction
            );

        transaction.riskScore =
            result.score;

        transaction.reasons =
            result.reasons;

        if (
            result.score >= 60
        ) {
            transaction.status =
                "SUSPICIOUS";
        }

        await transaction.save();

        if (
            transaction.status ===
            "SUSPICIOUS"
        ) {

            await Alert.create({
                transactionId:
                    transaction._id,

                riskScore:
                    result.score,

                reasons:
                    result.reasons
            });
        }

        res.json(
            transaction
        );
    }
);


// GET SUSPICIOUS TRANSACTIONS

app.get(
    "/transactions/suspicious",
    async (req, res) => {

        const data =
            await Transaction.find({
                status:
                    "SUSPICIOUS"
            });

        res.json(data);
    }
);


// GET FRAUD STATS

app.get(
    "/transactions/stats",
    async (req, res) => {

        const total =
            await Transaction.countDocuments();

        const suspicious =
            await Transaction.countDocuments(
            {
                status:
                    "SUSPICIOUS"
            });

        res.json({
            totalTransactions:
                total,

            suspiciousTransactions:
                suspicious
        });
    }
);


// GET ALERTS

app.get(
    "/alerts",
    async (req, res) => {

        const alerts =
            await Alert.find();

        res.json(alerts);
    }
);


app.listen(
    3000,
    () => {
        console.log(
            "Server Running On Port 3000"
        );
    }
);