import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

export async function getTasks(req, res) {
  try {
    const { search = "", status } = req.query;
    const query = {
      ...(status && status !== "All" ? { status } : {}),
      ...(search ? { title: { $regex: search, $options: "i" } } : {})
    };
    const tasks = await Task.find(query)
      .populate("assignedTo", "name email role")
      .populate("relatedCustomer", "name company")
      .populate("relatedLead", "name company")
      .sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function createTask(req, res) {
  try {
    const task = await Task.create({ ...req.body, assignedTo: req.body.assignedTo || req.user._id });
    await task.populate("assignedTo", "name email role");
    if (task.assignedTo?._id) {
      await Notification.create({
        user: task.assignedTo._id,
        title: "Task assigned",
        message: `You have a new task: ${task.title}`,
        type: "task"
      });
    }
    res.status(201).json(task);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function updateTask(req, res) {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate("assignedTo", "name email role");
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function deleteTask(req, res) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
