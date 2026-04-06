import Record from "../models/Record.js";

// CREATE
export const createRecord = async (req, res) => {
try {
const { amount, type, category, notes } = req.body;

if (!amount || !type || !category) {
return res.status(400).json({ message: "Missing fields" });
}

const record = await Record.create({
amount,
type,
category,
notes,
user: req.user.id
});

res.status(201).json(record);

} catch (err) {
res.status(500).json({ error: err.message });
}
};

// GET ALL
export const getRecords = async (req, res) => {
try {
const records = await Record.find({ user: req.user.id });
res.json(records);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

// DELETE
export const deleteRecord = async (req, res) => {
try {
await Record.findByIdAndDelete(req.params.id);
res.json({ message: "Deleted" });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


