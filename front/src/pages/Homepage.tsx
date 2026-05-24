import { ArrowLeftToLine, ArrowUpRightFromCircleIcon } from "lucide-react"
import React from "react"
import { Link } from "react-router-dom"
import MainCategories from "../components/MainCategories"
import FeaturedPosts from "../components/FeaturedPosts"
import PostList from "../components/PostList"


const Homepage = function () {
    return (
        <div className="mt-4 flex flex-col gap-4">
            {/* BREADCRUPSM */}
            <div className="flex items-center gap-4 text-sm">
                <Link to="/">Accueil</Link>
                <span>.</span>
                <span className="text-blue-800">Blogs et articles</span>
            </div>

            {/* INTRODUCTION */}
            <div className="flex justify-between">
                <div className="">
                    <h1 className="font-bold text-gray-900 text-4xl lg:text-5xl tracking-tight">
                    Apprenez sur des sujets divers et variés 
                    <span className="md:mt-2 block">Et améliorer votre culture</span>
                    </h1>

                    <p className="mt-8 text-lg max-w-xl">Améliorez-vous et apprenez de nouvelles choses grâce à plus de 100 articles divers et variés complètement gratuits.</p>
                </div>
                <Link to="/" className="relative hidden md:block">
                    <svg
                    viewBox="0 0 200 200"
                    width="200"
                    height="200"
                    className="text-base  tracking-widest  animate-spin animatedButton"
                    >
                        <path
                            id="circlePath"
                            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                            fill="none"
                        />
                        <text>
                            <textPath  href="#circlePath" startOffset="0%">
                                Ecrivez un article
                            </textPath>
                            <textPath href="#circlePath" startOffset="50%">
                                Lisez un article
                            </textPath>
                        </text>

                    </svg>
                    <button className="flex m-auto items-center absolute justify-center bg-blue-800  bottom-0 right-0 left-0 top-0 w-18 h-18 rounded-full">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="40"
                            height="40"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            >
                            <line x1="6" y1="18" x2="18" y2="6" />
                            <polyline points="9 6 18 6 18 15" />
                        </svg>
                    </button>
                </Link>
            </div>
            {/* CATEGORIES */}
            <MainCategories/>
            {/* FeaturedPosts */}
            <FeaturedPosts/>
            {/* POST LIST */}
            <div className="">
                <h1 className="text-gray-600  text-2xl my-4">Les articles récents</h1>
                <PostList/>
            </div>
        </div>
    )
}

export default Homepage