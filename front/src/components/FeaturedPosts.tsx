import React from "react";
import { Link } from "react-router-dom";

const FeaturedPosts = function () {
    return (
        <div className="mt-6 flex flex-col justify-between lg:flex-row gap-8">
            {/* First */}
            <div className="flex flex-col lg:w-1/2 w-full gap-4">
                <img src="featured1.jpeg" alt="Featured" className="rounded-3xl object-cover "/>
                <div className="flex items-center gap-4">
                    <h1 className="font-bold text-gray-900 text-2xl">01.</h1>
                    <Link to="/" className="text-base md:text-lg text-blue-800">Technologies</Link>
                    <span className="text-gray-500">Il ya 2 jours</span>
                </div>
                <Link to="/" className="text-gray-900 text-3xl font-bold ">Lorem ipsum dolor sit amet consectetur adipisicing elit.</Link>
            </div>
            {/* Others */}
            <div className="w-full flex gap-4 flex-col lg:w-1/2  ">

                <div className="flex gap-4 justify-between lg:h-1/3 items-center">
                    <div className="w-1/3 aspect-video">
                        <img src="featured2.jpeg" alt="" className="object-cover w-full  rounded-3xl " />
                    </div>

                    <div className="w-2/3">
                        {/* Details */}
                        <div className="flex gap-4 items-center lg:mb-4">
                            <h1 className="text-2xl font-semibold text-gray-900">02.</h1>
                            <Link  className="text-blue-800 text-base lg:text-lg" to="/test">Economie</Link>
                            <span className="text-sm text-gray-500">Il ya 2 jours</span>
                        </div>
                        <Link to="/" className="text-xl font-semibold lg:text-2xl">Lorem ipsum dolor sit, amet consectetur adipis</Link>
                    </div>
                </div>

                <div className="flex gap-4 justify-between lg:h-1/3 items-center">
                    <div className="w-1/3 aspect-video">
                        <img src="featured3.jpeg" alt="" className="object-cover w-full rounded-3xl " />
                    </div>

                    <div className="w-2/3">
                        {/* Details */}
                        <div className="flex gap-4 items-center lg:mb-4">
                            <h1 className="text-2xl font-semibold text-gray-900">02.</h1>
                            <Link  className=" text-blue-800 text-base lg:text-lg" to="/test">Economie</Link>
                            <span className="text-sm text-gray-500">Il ya 2 jours</span>
                        </div>
                        <Link to="/" className="text-xl font-semibold lg:text-2xl">Lorem ipsum dolor sit, amet consectetur adipis</Link>
                    </div>
                </div>

                <div className="flex gap-4 justify-between lg:h-1/3 items-center">
                    <div className="w-1/3 aspect-video">
                        <img src="featured4.jpeg" alt="" className="object-cover w-full rounded-3xl " />
                    </div>

                    <div className="w-2/3">
                        {/* Details */}
                        <div className="flex gap-4 items-center lg:mb-4">
                            <h1 className="text-2xl font-semibold text-gray-900">02.</h1>
                            <Link  className="text-blue-800 text-base lg:text-lg" to="/test">Economie</Link>
                            <span className="text-sm text-gray-500">Il ya 2 jours</span>
                        </div>
                        <Link to="/" className="text-xl font-semibold lg:text-2xl">Lorem ipsum dolor sit, amet consectetur adipis</Link>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default FeaturedPosts