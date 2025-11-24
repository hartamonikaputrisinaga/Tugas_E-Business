const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// CREATE (POST /items)
router.post("/", async (req, res) => {
    try {
        const item = await Item.create(req.body);
        res.status(201).json({
            message: "Item berhasil dibuat",
            data: item
        });
    } catch (error) {
        res.status(500).json({ message: "Gagal membuat item", error: error.message });
    }
});

// GET ALL (GET /items)
router.get("/", async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data", error: error.message });
    }
});

module.exports = router;