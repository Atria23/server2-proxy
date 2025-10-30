import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/", (req, res) => {
  res.send("✅ Server2 Proxy is running");
});

app.get("/trx", async (req, res) => {
  const baseUrl = "http://103.139.244.149:6868/trx";
  const params = new URLSearchParams(req.query);
  const targetUrl = `${baseUrl}?${params.toString()}`;

  try {
    const response = await fetch(targetUrl, { timeout: 10000 });
    const text = await response.text();
    res.status(response.status).send(text);
  } catch (error) {
    console.error("Proxy Error:", error);
    res.status(500).send("Proxy failed: " + error.message);
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`🚀 Proxy running on port ${PORT}`));
