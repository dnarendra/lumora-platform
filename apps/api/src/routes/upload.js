import { Router } from "express";
//import { multer } from 'multer';
import  path  from "node:path";
import  fs  from "node:fs";

import { z } from "zod";
// const multer = require("multer");
// const path = require("node:path");
// const fs = require("node:fs");
import { filesModel as fileUpload } from "../models/Upload.js";
//const fileUpload = require("../models/uploadModel");
// import {
//   authenticate,
//   authorize,
//   extractTokenFromRequest,
//   validateToken,
// } from "../middleware/authmiddleware.js";
//const { authenticate, authorize, extractTokenFromRequest, validateToken } = require("../middleware/authMiddleware");

export const uploadRouter = Router();
const fileNamer = (req, files) => {
  if (Array.isArray(files)) {
    return files.map((file) => {
      const { originalname, mimetype, size } = file;
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      return {
        originalname,
        mimetype,
        size,
        filename: uniqueSuffix + originalname + path.extname(originalname),
      };
    });
  } else {
    const { originalname, mimetype, size } = files;
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    return {
      originalname,
      mimetype,
      size,
      filename: uniqueSuffix + originalname + path.extname(originalname),
    };
  }
};

uploadRouter.post("/upload", async (req, res) => {
  try {
    const file = req.files;
    if (!file || file.length === 0) {
      return res
        .status(400)
        .json({
          error:
            "No file uploaded or  Invalid file type.Files should be .jpeg/.jpg/.png/.webp/pdf only",
        });
    } else if (file.size > 1024 * 1024 * 10) {
      return res
        .status(400)
        .json({ error: "File size exceeds the limit of 10MB" });
    } else if (file.size === 0) {
      return res.status(400).json({ error: "File is empty" });
    } else if (file.length > 1) {
      return res
        .status(400)
        .json({
          error: "Multiple files uploaded. Please upload one file at a time.",
        });
    }
    const { originalname, mimetype, size } = file;
    const uploadDir = path.join(__dirname, "../public/uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const currentUser = extractTokenFromRequest(req);
    const currentUserId = currentUser._id;
    const filePath = path.join(uploadDir, file.filename);
    fs.writeFileSync(filePath, file.buffer);
    const newFileName = fileNamer(req, file);
    const newFile = await fileUpload.create({
      originalname: newFileName.originalname,
      fileName: newFileName.filename,
      fileUrl: filePath,
      fileSize: newFileName.size,
      fileType: newFileName.mimetype,
      userId: currentUserId,
    });
    newFile.save();
    res
      .status(200)
      .json({ message: "File uploaded successfully", file: newFile });
  } catch (error) {
    console.error("Error uploading file:", error);
    res.status(500).json({ error: "Failed to upload file" });
  }
});
uploadRouter.post("/public", async (req, res) => {
  try {
    const files = req.files;
    if (!files || files.length === 0) {
      return res
        .status(400)
        .json({
          error:
            "No files uploaded or  Invalid file type.Files should be .jpeg/.jpg/.png/.webp/pdf only",
        });
    } else if (files.size > 1024 * 1024 * 10) {
      return res
        .status(400)
        .json({ error: "File size exceeds the limit of 10MB" });
    } else if (files.size === 0) {
      return res.status(400).json({ error: "File is empty" });
    }
    const uploadDir = path.join(__dirname, "../public/uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const currentUser = extractTokenFromRequest(req);
    const currentUserId = currentUser._id;
    const fileList = fileNamer(req, files);
    const savedFileList = [];
    for (const file of fileList) {
      const filePath = path.join(uploadDir, file.filename);
      fs.writeFileSync(filePath, file.buffer);
      let fileObj = {};
      fileObj.originalname = file.originalname;
      fileObj.fileName = file.filename;
      fileObj.fileUrl = filePath;
      fileObj.fileSize = file.size;
      fileObj.fileType = file.mimetype;
      fileObj.userId = currentUserId;
      savedFileList.push(fileObj);
    }
    const saveFile = await fileUpload.insertMany(savedFileList);
    return res
      .status(200)
      .json({ message: "Files uploaded successfully", files: saveFile });
  } catch (error) {
    console.error("Error uploading file:", error);
    return res.status(500).json({ error: "Failed to upload file" });
  }
});
