import express from "express";

const router = express.Router();

router.get("/search", async (req, res) => {
  const q = req.query.q;

  if (!q) {
    return res.status(400).json({
      message: "Query is required",
    });
  }

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      q as string
    )}&limit=5`,
    {
      headers: {
        "User-Agent": "NxtStays/1.0",
      },
    }
  );

  const data = await response.json();

  res.json(data);
});

export default router;