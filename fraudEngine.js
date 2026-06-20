const Rule =
    require("./models/Rule");

const Transaction =
    require("./models/Transaction");

async function calculateRisk(
    transaction
) {

    let score = 0;
    let reasons = [];

    const rules =
        await Rule.find({
            enabled: true
        });

    for (const rule of rules) {

        if (
            rule.name === "HIGH_AMOUNT" &&
            transaction.amount >
            rule.threshold
        ) {
            score += rule.score;

            reasons.push(
                "HIGH_AMOUNT"
            );
        }

        if (
            rule.name ===
                "FOREIGN_COUNTRY" &&
            transaction.country !==
                "India"
        ) {
            score += rule.score;

            reasons.push(
                "FOREIGN_COUNTRY"
            );
        }
    }

    const recentTransactions =
        await Transaction.countDocuments({
            userId:
                transaction.userId,

            createdAt: {
                $gte: new Date(
                    Date.now() -
                    60 * 60 * 1000
                )
            }
        });

    if (
        recentTransactions >= 5
    ) {
        score += 30;

        reasons.push(
            "HIGH_FREQUENCY"
        );
    }

    return {
        score,
        reasons
    };
}

module.exports =
    calculateRisk;