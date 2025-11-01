import express from "express";
import noteSchema from "../models/noteSchema.js";
import checkAuth from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Create Note
router.post("/create", checkAuth, async (req, res) => {
  const { note } = req.body;

  if (!note || note.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: "Note cannot be empty!",
    });
  }

  try {
    const newNote = await noteSchema.create({
      userId: req.user._id,
      note,
      isDraft: false,
    });

    res.status(201).json({ success: true, note: newNote });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Get All Notes (non-drafts)
router.get("/myNotes", checkAuth, async (req, res) => {
  try {
    const notes = await noteSchema
      .find({ userId: req.user._id, isDraft: false })
      .sort({ createdAt: -1 });

    res.json({ status: true, notes });
  } catch (error) {
    res.json({ message: error.message, status: false });
  }
});

// ✅ Get Draft Notes
router.get("/drafts", checkAuth, async (req, res) => {
  try {
    const drafts = await noteSchema
      .find({ userId: req.user._id, isDraft: true })
      .sort({ createdAt: -1 });

    res.json({ status: true, notes: drafts });
  } catch (error) {
    res.json({ message: error.message, status: false });
  }
});

// ✅ Move Note to Draft
router.put("/moveToDraft/:id", checkAuth, async (req, res) => {
  try {
    const note = await noteSchema.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isDraft: true },
      { new: true }
    );

    if (!note) return res.status(404).json({ success: false, message: "Note not found" });

    res.json({ success: true, note });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Restore Draft
router.put("/restore/:id", checkAuth, async (req, res) => {
  try {
    const note = await noteSchema.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isDraft: false },
      { new: true }
    );

    if (!note) return res.status(404).json({ success: false, message: "Note not found" });

    res.json({ success: true, note });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Permanently Delete Note
router.delete("/delete/:id", checkAuth, async (req, res) => {
  try {
    const note = await noteSchema.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!note) return res.status(404).json({ success: false, message: "Note not found" });

    res.json({ success: true, message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Update Note
router.put("/update/:id", checkAuth, async (req, res) => {
  const { note } = req.body;

  if (!note || note.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Note cannot be empty" });
  }

  try {
    const updatedNote = await noteSchema.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { note },
      { new: true }
    );

    if (!updatedNote)
      return res.status(404).json({ success: false, message: "Note not found" });

    res.json({ success: true, note: updatedNote });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
