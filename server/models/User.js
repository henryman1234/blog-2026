import mongoose from "mongoose";

const UserSchema = new mongoose.Schema ({
    clerkId: {
       type: String,
       required: true,
       unique: true 
    },
    username: {
        type: String,
        required: true,
        unique:true,
        minLength: 3,
    },
    img: {
        type: String,
    },
    savedPosts: {
        type: [String],
        default: []
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        trim: true
    }

}, {timestamps: true})

const User = mongoose.model("User", UserSchema)
export default User