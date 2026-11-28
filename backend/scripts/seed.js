import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Customer from "../models/Customer.js";
import Lead from "../models/Lead.js";
import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

dotenv.config();

await connectDB();
await Promise.all([
  User.deleteMany({}),
  Customer.deleteMany({}),
  Lead.deleteMany({}),
  Task.deleteMany({}),
  Notification.deleteMany({})
]);

const password = await bcrypt.hash("Admin@123", 10);
const [admin, manager, executive] = await User.create([
  { name: "Alex Johnson", email: "admin@crm360.com", password, role: "Admin", phone: "9876543210" },
  { name: "Sarah Thomas", email: "manager@crm360.com", password, role: "Sales Manager", phone: "9876543211" },
  { name: "Daniel Mathew", email: "executive@crm360.com", password, role: "Sales Executive", phone: "9876543212" }
]);

const customers = await Customer.create([
  { name: "Anita Roy", company: "Nova Systems", email: "anita@novasystems.com", phone: "9847001001", source: "Referral", owner: manager._id, notes: "Enterprise account" },
  { name: "Rahul Nair", company: "GreenLeaf Foods", email: "rahul@greenleaf.com", phone: "9847001002", source: "Website", owner: executive._id },
  { name: "Meera Joseph", company: "Bright Media", email: "meera@brightmedia.com", phone: "9847001003", source: "Event", owner: executive._id }
]);

const leads = await Lead.create([
  { name: "Vivek Kumar", company: "TechWave", email: "vivek@techwave.com", phone: "9847002001", value: 85000, source: "Website", status: "Qualified", assignedTo: executive._id, notes: "Interested in annual plan" },
  { name: "Priya Menon", company: "UrbanWorks", email: "priya@urbanworks.com", phone: "9847002002", value: 120000, source: "Referral", status: "Proposal Sent", assignedTo: manager._id },
  { name: "Arjun Das", company: "PixelCraft", email: "arjun@pixelcraft.com", phone: "9847002003", value: 65000, source: "Social Media", status: "Contacted", assignedTo: executive._id },
  { name: "Nisha Paul", company: "CloudNest", email: "nisha@cloudnest.com", phone: "9847002004", value: 150000, source: "Event", status: "Won", assignedTo: manager._id }
]);

await Task.create([
  { title: "Follow up with TechWave", description: "Discuss annual CRM plan.", dueDate: new Date(Date.now() + 86400000), priority: "High", status: "Pending", assignedTo: executive._id, relatedLead: leads[0]._id },
  { title: "Send proposal to UrbanWorks", dueDate: new Date(Date.now() + 2 * 86400000), priority: "High", status: "In Progress", assignedTo: manager._id, relatedLead: leads[1]._id },
  { title: "Welcome Nova Systems", dueDate: new Date(Date.now() + 4 * 86400000), priority: "Medium", status: "Pending", assignedTo: manager._id, relatedCustomer: customers[0]._id }
]);

await Notification.create([
  { user: admin._id, title: "Welcome to CRM360", message: "Your CRM workspace is ready.", type: "system" },
  { user: executive._id, title: "New lead assigned", message: "Vivek Kumar from TechWave is assigned to you.", type: "lead" },
  { user: manager._id, title: "Upcoming deadline", message: "Proposal task for UrbanWorks is due soon.", type: "deadline" }
]);

console.log("Seed completed.");
console.log("Admin: admin@crm360.com / Admin@123");
console.log("Manager: manager@crm360.com / Admin@123");
console.log("Executive: executive@crm360.com / Admin@123");
await mongoose.connection.close();
