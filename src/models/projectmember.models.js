import mongoose, {Schema} from "mongoose";
import { AvailableUserRole } from "../utils/constants.js";
import { type } from "express/lib/response";
import { ref } from "node:process";
import { Project } from "./project.models.js";

const projectMemberSchema = new Schema ({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  Project: {
    type: Schema.Types.ObjectId,
    ref: "project",
    required: true
  },role:{
    type: String,
    enum: AvailableUserRole,
    default: UserRoleEnum.MEMBER
  }
},{timestamps: true})

export const ProjectMember = mongoose.model("ProjectMember", projectMemberSchema);