import { SignUp } from "@clerk/clerk-react";
import React from "react";

const RegisterPage = function () {
    return (
        <div className="h-[calc(100vh-64px)] flex items-center justify-center md:h-[calc(100vh-80px)]">
            <SignUp  signInUrl="/login"/>
        </div>
    )
}

export default RegisterPage