import mongoose, { Schema } from "mongoose";


const commentSchema = new Schema ({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    post:{
        type:  mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Post"
    },
    desc: {
        type: String,
        required: true
    },


}, {timestamps: true})

const Comment = mongoose.model("Comment", commentSchema)

export default Comment