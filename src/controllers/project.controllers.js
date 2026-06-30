import { User } from "../models/user.models.js";
import {project} from "../models/project.models.js"
import {projectMember} from "../models/projectmember.models.js"
import {ApiResponse} from "../utils/api-response.js"
import {ApiError} from "../utils/api-error.js"
import { asyncHandler } from "../utils/async-handler.js";

const getProjects = asyncHandler(async (req, res) => {
  // test
});

const getProjectsById = asyncHandler(async (req, res) => {
  // test
});

const createProject = asyncHandler(async (req, res) => {
  // test
});

const updateProject = asyncHandler(async (req, res) => {
  // test
});

const deleteProject = asyncHandler(async (req, res) => {
  // test
});

const addMembersToProject = asyncHandler(async (req, res) => {
  // test
});

const getProjectsMembers = asyncHandler(async (req, res) => {
  // test
});

const updateMemberRole = asyncHandler(async (req, res) => {
  // test
});

const deleteMember = asyncHandler(async (req, res) => {
  // test
});


export {
  addMembersToProject,
  createProject,
  deleteMember,
  getProjects,
  getProjectsById,
  getProjectsMembers,
  updateProject,
  deleteProject,
  updateMemberRole
};