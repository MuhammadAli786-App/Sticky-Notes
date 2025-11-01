import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    note: { type: String, required: true },
    isDraft: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("notes", noteSchema);
