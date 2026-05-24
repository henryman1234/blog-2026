import React from "react";
import { Link, useParams } from "react-router-dom";
import PostMenuActions from "../components/PostMenuActions";
import Search from "../components/Search";
import Comments from "../components/Comments";
import apiRequest from "../utils/apiRequest";
import { useQuery } from "@tanstack/react-query";
import fr from "timeago.js/lib/lang/fr"
import { format, register } from "timeago.js";

const SinglePostPage = function () {

    register("fr", fr);

    const fetchPost = async function (slug: string | undefined) {
        const res = await apiRequest.get(`/api/posts/${slug}`)
        return res.data
    }

    const {slug} = useParams();

    const {isPending, error, data} = useQuery({
        queryKey: ["posts", slug],
        queryFn: () => fetchPost(slug)
    })

    console.log(data)

    if (isPending) return "Chargement du poste en cours..."
    if (error) return "Une érreur s'est produite " + error?.message
    if (!data) return "L'article n'a pas été trouvé..."


    return (
        <div className="flex gap-8 flex-col">
           {/* Details */}
           <div className="flex flex-col mt-4  gap-8 md:justify-between md:flex-row">
                <div className="flex flex-col gap-6 lg:w-3/5">
                    <h1 className="text-gray-900 font-bold tracking-tight text-4xl text-wrap">{data.title}</h1>
                    <div className="flex  flex-wrap text-gray-400  gap-2 items-center">
                        <span>Rédigé par</span>
                        <Link to="/" className="text-blue-800 font-medium ">{data.user.username}</Link>
                        <span>sur le thème</span>
                        <Link to="/" className="text-blue-800 font-medium ">{data.category}</Link>
                        <span>{format(data.createdAt, "fr")}</span>
                    </div>
                    <p className="leading-relaxed text-base text-gray-600">{data.desc}</p>
                </div>
                <div className="lg:w-2/5 block overflow-hidden">
                    <img src={data?.img || "postImg.jpeg"}  className="rounded-2xl max-h-full object-cover"alt="" />
                </div>
           </div>
           {/* Content */}
           <div className="flex flex-col gap-8 md:justify-between md:flex-row">
                <div className="flex gap-4 flex-col text-gray-600 lg:text-lg text-justify">
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>


                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi facilis quam veniam aliquam sunt consectetur repudiandae in totam ratione veritatis, molestiae suscipit laboriosam officiis incidunt, aliquid iusto. Quibusdam, cum explicabo Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum commodi inventore, quis mollitia doloribus modi consequatur laudantium molestiae repudiandae. Ducimus consequuntur dolorem culpa. Voluptatibus ipsam, illo molestias atque optio magnam.</p>
                </div>

                {/* Menu*/}
                <div className="px-4 h-max sticky top-8">
                    <h1 className=" mb-4 text-sm font-medium">Auteur</h1>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            {data.user.img && <img src={data.user.img}className="w-13 h-13 rounded-full object-cover" alt="" />}

                            <Link to="/" className="  font-medium text-blue-800">{data.user.username}</Link>
                        </div>
                        <p className="text-gray-500 text-sm">Lorem ipsum dolor sit, amet.</p>
                        <div className="flex gap-2">
                            <Link to="/">
                                <img src="facebook.svg" alt="" />
                            </Link>

                            <Link to="/">
                                <img src="instagram.svg" alt="" />
                            </Link>
                        </div>
                    </div>
                    <PostMenuActions post={data}/>
                    <h1 className="mt-6 mb-4 text-sm font-medium">Catégories</h1>
                    <div className="flex flex-col  text-sm gap-2">
                        <Link to="/" className="underline">Tous</Link>
                        <Link to="/" className="underline">Economie</Link>
                        <Link to="/" className="underline">Marketing</Link>
                        <Link to="/" className="underline">Technologies</Link>
                        <Link to="/" className="underline">Database</Link>
                        <Link to="/" className="underline">Tous</Link>
                    </div>
                    <h1 className="mt-6 mb-4 text-sm font-medium">Rechercher</h1>
                    <Search/>
                </div>
           </div>

           {/* Comments */}
           <Comments postId={data?._id}/>
        </div>
    )
}

export default SinglePostPage