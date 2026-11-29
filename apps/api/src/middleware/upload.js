// import { path } from "node:path";
// import { fs } from "node:fs";

// const fileStorage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         const uploadDir = path.join(__dirname, "../public/uploads");
//         if (!fs.existsSync(uploadDir)) {
//             fs.mkdirSync(uploadDir, { recursive: true });
//         }
//         cb(null, uploadDir);
//     },
//     filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//         cb(null, uniqueSuffix + file.originalname + path.extname(file.originalname));
//     },
// });

// const upload = multer({
//     storage: multer.memoryStorage(),
//     limits: { fileSize: 1024 * 1024 * 10 },
//     dest: (req, res, cb) => {
//         const file = req.file;
//         if (!file) {
//             return cb(new Error("No file uploaded"), false);
//         }
//         const uploadDir = path.join(__dirname, "../public/uploads");
//         if (!fs.existsSync(uploadDir)) {
//             fs.mkdirSync(uploadDir, { recursive: true });
//         }
//         cb(null, uploadDir);
//     }
// });
// const uploadMiddleWare = upload.fields([
//     { name: "avatar", maxCount: 1 },
//     { name: 'gallery', maxCount: 10 },
//     { name: 'videos', maxCount: 5 }
// ]);
// const storage = multer.memoryStorage({
//     destination: (req, res, cb) => {
//         const file = req.file;
//         if (!file) {
//             return cb(new Error("No file uploaded"), false);
//         }
//         const uploadDir = path.join(__dirname, "../public/uploads");
//         if (!fs.existsSync(uploadDir)) {
//             fs.mkdirSync(uploadDir, { recursive: true });
//         }
//         cb(null, uploadDir);
//     }
// });
// const uploads = multer({
//     storage: storage,
//     limits: { fileSize: 1024 * 1024 * 10 },
//     array: {
//         name: "files",
//         maxCount: 10,
//     },
//     single: {
//         name: "file",
//         maxCount: 1,
//     },
//     filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//         cb(null, uniqueSuffix + file.originalname + path.extname(file.originalname));
//     },
//     dest: (req, res, cb) => {
//         const files = req.files;
//         if (!files) {
//             return cb(new Error("No files uploaded"), false);
//         }
//         if (req.files?.files?.length > 10) {
//             return cb(new Error("Maximum 10 files can be uploaded"), false);
//         }
//         const uploadDir = path.join(__dirname, "../public/uploads");
//         if (!fs.existsSync(uploadDir)) {
//             fs.mkdirSync(uploadDir, { recursive: true });
//         }
//         cb(null, uploadDir);
//     }
// });

// const fileFilter = (req, file, cb) => {
//     if (
//         file.mimetype === "image/jpeg" ||
//         file.mimetype === "image/png" ||
//         file.mimetype === "image/jpg" ||
//         file.mimetype === "image/webp" ||
//         file.mimetype === "application/pdf"
//     ) {
//         return cb(null, true);
//     } else {
//         return cb(new Error("Invalid file type"), false);
//     }
// };
// module.exports = { upload, uploadMiddleWare, storage, uploads, fileFilter };
