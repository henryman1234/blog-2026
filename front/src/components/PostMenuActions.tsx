import { Delete, DeleteIcon, LucideDelete, Save, SaveAllIcon, SaveOff, Trash } from "lucide-react";
import React from "react";
import type { PostData } from "./PostListItem";
import { useAuth, useUser } from "@clerk/clerk-react";


const PostMenuActions = function ({post}: {post: PostData}) {

    const {user} = useUser()
    const {getToken} = useAuth()


    return (
        <div className="">
            <h1 className=" mb-4 mt-6 text-sm font-medium">Actions</h1>

            <div className="flex items-center gap-2 text-sm py-2 cursor-pointer">
                <Save className="w-5 h-5 text-green-500 fill-green-500"/>
                <span>Enregistrer cet article</span>
            </div>


            {user && post.user.username === user?.username && <div className="flex items-center gap-2 text-sm py-2 cursor-pointer">
                <Trash className="w-5 h-5 text-red-500"/>
                <span>Supprimer cet article</span>
            </div>}

        </div>
    )
}

export default PostMenuActions