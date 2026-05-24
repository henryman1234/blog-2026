import React from "react";
import { format, register } from "timeago.js";
import fr from "timeago.js/lib/lang/fr"


export interface CommentData {
    _id: string
    user: {
        username: string,
        img: string
    },
    desc: string,
    post: string,
    createdAt: string,
    img?: string
}

const CommentItem = function ({comment}: {comment: CommentData}) {

    register("fr", fr)

    return (
        <div className="p-4 bg-slate-50 rounded-xl ">
            <div className="flex items-center gap-4">
                <img src={comment.user.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                <span className="text-gray-600 font-medium">{comment?.user?.username}</span>
                <span className="text-sm text-gray-500">{format(comment.createdAt, "fr")}</span>
            </div>
            <div className="mt-4 text-gray-900">
                <p>
                    {comment.desc}
                </p>
            </div>
        </div>
    )
}

export default CommentItem