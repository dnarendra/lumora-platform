import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true, select: false },
    // role: {
    //   type: String,
    //   enum: ["customer", "dealer", "admin"],
    //   default: "customer",
    // },
    role:[{
       type: mongoose.Schema.Types.ObjectId,
       ref: "Role",
    }],
    isActive: { type: Boolean, default: true },
    emailVerifiedAt: { type: Date, default: null },
    refreshSessions: [
      {
        sessionId: { type: String, required: true },
        tokenHash: { type: String, required: true },
        expiresAt: { type: Date, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    passwordResetHash: { type: String, select: false },
    passwordResetExpiresAt: { type: Date, select: false },
    failedLoginCount: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    lastLoginAt: Date,
  },
  { timestamps: true, versionKey: false },
);
const permissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength:20
    },
    description:{
      type:String,
      require:false,
      default:'',
    }
  },
  { timestamps: true, versionKey: false },
);
const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      tirm: true,
      minlength: 5,
      maxlength: 20,
    },
    summary: {
      type: String,
      required: false,
      trim: true,
      max: 500,
      default: "",
    },
    description: {
      type: String,
      required: false,
      trim: true,
      max: 5000,
      default: "",
    },
    status: { type: Boolean, required: false, default: false },
    isPublished: { type: Boolean, required: false, default: false },
    permissions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Permission",
    }],
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);
userSchema.index({ email: 1 }, { unique: true });
roleSchema.index({ name: 1 },{unique:true})
export const User = mongoose.model("User", userSchema);
export const Role = mongoose.model("Role",roleSchema);
export const Permission=mongoose.model("Permission",permissionSchema)
