import Record from "../models/Record.js";

export const getSummary = async (req, res) => {
try {
const records = await Record.find({ user: req.user.id });

let income = 0;
let expense = 0;

records.forEach(r => {
if (r.type === "income") income += r.amount;
else expense += r.amount;
});

res.json({
totalIncome: income,
totalExpense: expense,
balance: income - expense
});

} catch (err) {
res.status(500).json({ error: err.message });
}
};


