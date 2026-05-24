import { Menu, X } from "lucide-react"
import React, { useEffect, useState } from "react"
import Image from "./Image"
import {UserButton, SignedOut, SignedIn, useAuth} from "@clerk/clerk-react"

const  Navbar = function () {

    const [isOpen , setIsOpen] = useState(false)

    const {getToken}  = useAuth();
    
    useEffect(function() {
        getToken().then(function (token){
            // console.log(token)
        })
    },[])

    return (
        <div className="h-16 md:h-20 flex items-center justify-between">
            {/* LOGO */}
            <a href="/" className="flex flex-row gap-4 items-center">
                <img className="w-10 h-10 " src="logo.png" alt=""/>
                {/* <Image w={32} h={32} alt="Logo" src="logo.png"/> */}
                <span className="text-gray-900 text-2xl font-bold">HenryBlog</span>
            </a>

            {/* Mobile Navigation */}
            <div className={`md:hidden`}>
                <div onClick={function () {
                    setIsOpen(!isOpen)
                }}>
                    {isOpen ? <X className="w-7  h-7"/> : <Menu  className="w-7  h-7 "/>}
                </div>

                {/* Mobile List */}
                <div className={` absolute gap-10 top-16 text-lg font-medium transition-all duration-200 ease-in-out ${isOpen ? "-right-0" : "right-[100%]"} h-screen flex items-center justify-center flex-col w-full `}>
                    <a href="/" >Acceuil</a>
                    <a href="/" >Trending</a>
                    <a href="/" >Plus Populaires</a>
                    <a href="/" >A-propos</a>
                    <a href="/" >
                        <button className="text-white rounded-2xl px-4 py-2 bg-blue-800">Se connecter 👋</button>
                    </a>
                </div>
          
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8 xl:gap-12 items-center text-gray-900 font-medium">
                <a href="/" >Acceuil</a>
                <a href="/" >Trending</a>
                <a href="/" >Plus Populaires</a>
                <a href="/" >A-propos</a>
                <SignedOut>
                    <a href="/login" >
                        <button className="text-white rounded-2xl px-4 py-2 bg-blue-800">Se connecter 👋</button>
                    </a>
                </SignedOut>
                <SignedIn>
                    <UserButton/>
                </SignedIn>
            </div>

        </div>
    )
}

export default Navbar