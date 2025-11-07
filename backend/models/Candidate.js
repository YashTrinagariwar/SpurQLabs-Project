import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    position_applied: { type: String, required: true },
    experience: { type: Number, required: true },
    current_position: { type: String,required:true },
    resumeFileId: mongoose.Schema.Types.ObjectId,
    videoFileId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true }
);

const Candidate = mongoose.model("Candidate", candidateSchema);
export default Candidate;
