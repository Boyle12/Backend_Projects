import { type } from "express/lib/response";
import mongoose, {Schema} from "mongoose";
import schema from "mongoose/lib/schema";

const projectSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true },
);

export const Project = mongoose.model("project", projectSchema);