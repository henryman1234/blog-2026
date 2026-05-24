import { SearchIcon } from "lucide-react";
import React from "react";


const Search = function  () {
    return (
        <div className="flex gap-2 items-center p-2 rounded-full bg-gray-100">
            <SearchIcon className="w-5 h-5"/>
            <input type="text" placeholder="Rechercher..." className="outline-none"/>

        </div>
    )
}

export default Search