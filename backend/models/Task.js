import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    dueDate: { type: Date },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    relatedCustomer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    relatedLead: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
