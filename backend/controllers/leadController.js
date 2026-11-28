import Lead from "../models/Lead.js";
import Customer from "../models/Customer.js";
import Notification from "../models/Notification.js";

export async function getLeads(req, res) {
  try {
    const { search = "", status } = req.query;
    const query = {
      ...(status && status !== "All" ? { status } : {}),
      ...(search ? {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { company: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } }
        ]
      } : {})
    };
    const leads = await Lead.find(query)
      .populate("assignedTo", "name email role")
      .populate("customer", "name company")
      .sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function createLead(req, res) {
  try {
    const data = { ...req.body, assignedTo: req.body.assignedTo || req.user._id };
    const lead = await Lead.create(data);
    await lead.populate("assignedTo", "name email role");
    if (lead.assignedTo?._id) {
      await Notification.create({
        user: lead.assignedTo._id,
        title: "New lead assigned",
        message: `${lead.name} has been assigned to you.`,
        type: "lead"
      });
    }
    res.status(201).json(lead);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function updateLead(req, res) {
  try {
    const oldLead = await Lead.findById(req.params.id);
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate("assignedTo", "name email role");
    if (!lead) return res.status(404).json({ message: "Lead not found" });

    if (oldLead && req.body.status && req.body.status !== oldLead.status && lead.assignedTo?._id) {
      await Notification.create({
        user: lead.assignedTo._id,
        title: "Lead updated",
        message: `${lead.name} moved to ${lead.status}.`,
        type: "lead"
      });
    }
    res.json(lead);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function deleteLead(req, res) {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead deleted" });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function convertLead(req, res) {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    if (lead.status === "Won" && lead.customer) return res.status(400).json({ message: "Lead already converted" });

    const customer = await Customer.create({
      name: lead.name,
      company: lead.company,
      email: lead.email,
      phone: lead.phone,
      source: lead.source,
      owner: lead.assignedTo || req.user._id,
      notes: lead.notes
    });
    lead.status = "Won";
    lead.customer = customer._id;
    await lead.save();

    res.json({ message: "Lead converted to customer", lead, customer });
  } catch (error) { res.status(400).json({ message: error.message }); }
}
