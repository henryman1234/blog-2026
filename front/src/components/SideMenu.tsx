import type { Sidebar } from "lucide-react";
import React from "react";
import Search from "./Search";
import { Link } from "react-router-dom";


const SideMenu = function () {
    return (
        <div className="top-8 h-max sticky px-4">
            <h1 className="mb-4 text-sm font-medium">Rechercher</h1>
            <Search/>
            <h1 className="mb-4 mt-8 text-sm font-medium">Filtrer</h1>
            <div className="flex flex-col gap-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="sort" 
                        value="newest"  
                        className="appearance-none  bg-white w-4 h-4 border-blue-800 border-[1.5px] checked:bg-blue-800 rounded-sm cursor-pointer " 
                    />
                    Newest
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="sort" 
                        value="popular"  
                        className="appearance-none w-4  bg-white h-4 border-blue-800 border-[1.5px] checked:bg-blue-800 rounded-sm cursor-pointer " 
                    />
                    Most Popular
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="sort" 
                        value="trending"  
                        className="appearance-none w-4 h-4 bg-white border-blue-800 border-[1.5px] checked:bg-blue-800 rounded-sm cursor-pointer " 
                    />
                    Trending
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="sort" 
                        value="oldest"  
                        className="appearance-none w-4 h-4 bg-white border-blue-800 border-[1.5px] checked:bg-blue-800 rounded-sm cursor-pointer " 
                    />
                    Oldest
                </label>
            </div>
            <h1 className="mb-4 mt-8 text-sm font-medium">Catégories</h1>
            <div className="flex flex-col gap-2">
                <Link className="underline" to="/posts">Tous les articles</Link>
                <Link to="/posts?cat=btp" className="underline">BTP</Link>
                <Link to="/posts?cat=economics" className="underline">Economie</Link>
                <Link to="/posts?cat=technologies" className="underline">Technologies</Link>
                <Link to="/posts?cat=sciences" className="underline">Sciences</Link>
                <Link to="/posts?cat=education" className="underline">Education</Link>
                <Link to="/posts?cat=others" className="underline">Autres</Link> 
            </div>
        </div>
    )
}

export default SideMenu