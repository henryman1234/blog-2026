import React from "react";
import "./layout.scss";
import {Outlet} from "react-router-dom"
import Navbar from "../components/Navbar";

const Layout = function () {
    return (
        <section className="px-4 w-full max-w-7xl mx-auto md:px-8 xl:px-16 2xl:px-18">
            <Navbar/>
            <main>
                <Outlet/>
            </main>
            
        </section>
    )
}

export default Layout