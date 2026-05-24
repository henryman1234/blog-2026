import { Search } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const MainCategories = function () {
    return (
        <div className="bg-white hidden rounded-3xl lg:rounded-full p-4 shadow-lg md:flex items-center gap-8">
            {/* Link */}
            <div className="flex items-center justify-between flex-wrap flex-1">
                <Link className="text-white px-4 py-2 rounded-full bg-blue-800" to="/posts">Tous les articles</Link>
                <Link to="/posts?cat=btp" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">BTP</Link>
                <Link to="/posts?cat=gc" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Génie civil</Link>
                <Link to="/posts?cat=economics" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Economie</Link>
                <Link to="/posts?cat=technologies" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Technologies</Link>
                <Link to="/posts?cat=sciences" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Sciences</Link>
                <Link to="/posts?cat=education" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Education</Link>
                <Link to="/posts?cat=others" className="hover:bg-blue-50 text-gray-900 px-4 py-2 rounded-full">Autres</Link>
            </div>

            <span className="text-xl text-gray-900 font-bold">|</span>
            {/* Search */}
            <div id="search" className=" px-4 py-2 flex items-center border border-gray-300 rounded-full gap-2">
                <Search className="w-5 h-5 text-gray-400"/>
                <input placeholder="Rechercher un arcticle" type="text" className="bg-transparent text-gray-900 text-sm outline-none   h-full" />
            </div>
        </div>
    )
}

export default MainCategories