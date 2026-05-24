import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Link, useParams } from "react-router-dom";
import {format, register} from "timeago.js"
import fr from "timeago.js/lib/lang/fr"
import apiRequest from "../utils/apiRequest";


export type PostData = {
    title: string,
    slug: string,
    content: string
    desc: string,
    createdAt: string,
    user: {
      username: string  
    },
    category: string,
    isFeatured: boolean,
    img?: string
}

register("fr", fr)

const PostListItem = function ({post}: {post: PostData}) {



    return (
        <div className="flex flex-col lg:flex-row gap-8 mb-4">
            {/* Image */}
            <div className="lg:w-1/3">
                <img src={post?.img || "postImg.jpeg"} className="object-cover rounded-2xl max-w-full "alt="Image de l'article" />
            </div>

            {/* Details */}
            <div className="flex flex-col gap-4 lg:w-2/3">
                <Link to="/" className="text-3xl md:text-4xl tracking-tight text-gray-900 font-semibold">{post.title}</Link>

                <div className="flex flex-wrap text-gray-400 gap-2 items-center">
                    <span>Rédigé par</span>
                    <Link to="/" className="text-blue-800 ">{post.user.username}</Link>
                    <span>sur le thème</span>
                    <Link to="/" className="text-blue-800 ">{post.category}</Link>
                    <span>{format(post.createdAt, "fr")}</span>
                </div>
                
                <p className="leading-relaxed text-base text-gray-900">{post.desc}</p>

                <Link to={`/${post.slug}`} className="text-base text-blue-800 underline">En savoir plus</Link>

            </div>

        </div>
    )
}

export default PostListItem