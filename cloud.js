const express = require('express');
const app = express();
app.use(express.json());

// Cloud endpoint to receive data
app.post('/api/upload', (req, res) => {
  console.log("📦 Received JSON from client:", req.body);
  res.json({ status: "success", received: req.body });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Cloud server running on port ${PORT}`));
