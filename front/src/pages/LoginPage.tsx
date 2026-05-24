import { SignIn } from "@clerk/clerk-react";
import React from "react";

const LoginPage = function () {
    return (
        <div className="h-[calc(100vh-64px)] items-center justify-center flex  md:h-[calc(100vh-80px)]">
            <SignIn signUpUrl="/register"/>
        </div>
    )
}

export default LoginPage