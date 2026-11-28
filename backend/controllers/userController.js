import User from "../models/User.js";

export async function getUsers(req, res) {
  const users = await User.find().select("-password").sort({ name: 1 });
  res.json(users);
}

export async function updateUser(req, res) {
  const allowed = ["name", "role", "phone"];
  const update = {};
  for (const key of allowed) if (req.body[key] !== undefined) update[key] = req.body[key];
  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}
