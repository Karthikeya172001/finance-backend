import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
amount: {
type: Number,
required: true
},
type: {
type: String,
enum: ["income", "expense"],
required: true
},
category: {
type: String,
required: true
},
notes: {
type: String
},
user: {
type: String,
required: true
}
}, { timestamps: true });

export default mongoose.model("Record", recordSchema);


