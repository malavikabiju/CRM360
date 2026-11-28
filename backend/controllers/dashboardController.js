import Customer from "../models/Customer.js";
import Lead from "../models/Lead.js";
import Task from "../models/Task.js";

export async function dashboard(req, res) {
  try {
    const [totalCustomers, activeLeads, pendingTasks, closedDeals, leads, tasks] = await Promise.all([
      Customer.countDocuments(),
      Lead.countDocuments({ status: { $nin: ["Won", "Lost"] } }),
      Task.countDocuments({ status: { $ne: "Completed" } }),
      Lead.countDocuments({ status: "Won" }),
      Lead.find().select("name company value status createdAt").sort({ createdAt: -1 }).limit(8),
      Task.find({ status: { $ne: "Completed" } }).populate("assignedTo", "name").sort({ dueDate: 1 }).limit(5)
    ]);

    const salesOverview = await Lead.aggregate([
      { $match: { status: "Won" } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          value: { $sum: "$value" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const pipeline = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 }, value: { $sum: "$value" } } }
    ]);

    res.json({ stats: { totalCustomers, activeLeads, pendingTasks, closedDeals }, leads, tasks, salesOverview, pipeline });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
