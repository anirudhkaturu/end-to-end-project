import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    task_name: {
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        required: true,
        default: false
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
}, { timestamps: true });

export default mongoose.model("Item", itemSchema);
