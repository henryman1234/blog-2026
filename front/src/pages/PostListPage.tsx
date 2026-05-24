import React, { useState } from "react";
import PostList from "../components/PostList";
import SideMenu from "../components/SideMenu";

const PostListPage =  function () {

    const [open, setOpen] = useState<boolean>(false)

    const handleChange = function () {
        setOpen(function (state) {
            return !state
        })
    }

    return (
        <div className="">
            <h1  className="text-2xl font-medium text-gray-900 mb-4 lg:mb-4">Developpement du blog</h1>
            <button onClick={handleChange} className="bg-blue-800 px-4 py-2 text-sm md:hidden  rounded-2xl mb-4 text-white">
                {open ? "Fermer" : "Filtrer ou rechercher"}
            </button>
            <div className="flex md:justify-between md:flex-row flex-col-reverse gap-8">
                <div className="">
                    <PostList/>
                </div>
                <div className={`${open ? "block" : "hidden"} md:block`}>
                    <SideMenu/>
                </div>
            </div>
        </div>
    )
}

export default PostListPage