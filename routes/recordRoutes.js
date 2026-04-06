import express from "express";
import {
createRecord,
getRecords,
deleteRecord
} from "../controllers/recordController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, createRecord);
router.get("/", auth, getRecords); // ✅ THIS LINE MUST EXIST
router.delete("/:id", auth, deleteRecord);

export default router;

