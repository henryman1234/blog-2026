import mongoose, { Schema } from "mongoose";


const postSchema = new Schema ({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    img: {
        type: String
    },
    title: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        required: true,
        type: String,
        unique: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        default: "general"
    },
    desc: {
        type: String
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    visit: {
        type: Boolean,
        default: 0
    }

}, {timestamps: true})

const Post = mongoose.model("Post", postSchema)
export default Post