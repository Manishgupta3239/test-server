import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      // index: true 
    },

    email: {
      type: String,
      required: true,
      unique: true, // automatically creates index
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

  },
  {
    timestamps: true
  }
);


// userSchema.index({ name: 1, age: -1 });

export const User = mongoose.model("User", userSchema);