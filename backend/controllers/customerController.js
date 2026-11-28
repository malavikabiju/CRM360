import Customer from "../models/Customer.js";

export async function getCustomers(req, res) {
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
    const customers = await Customer.find(query).populate("owner", "name email").sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function createCustomer(req, res) {
  try {
    const customer = await Customer.create({ ...req.body, owner: req.user._id });
    res.status(201).json(customer);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function updateCustomer(req, res) {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function deleteCustomer(req, res) {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted" });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
