import express from "express";
const app = express();
app.use(express.json());

app.post("/api/signup", (req, res) => {
  console.log("Received signup:", req.body);

  const { name, phone } = req.body || {};

  if (!name || !name.trim()) {
    return res.status(400).json({ errors: { name: "Name is required." } });
  }
  if (!phone || typeof phone !== "string" || phone.length < 8) {
    return res.status(400).json({ errors: { phone: "Invalid phone." } });
  }

  return res.status(200).json({ message: "Signup successfully", data: { id: Date.now() } });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mock API listening at http://localhost:${PORT}`);
});