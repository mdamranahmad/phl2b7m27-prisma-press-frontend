"use client";

import { Button } from "@/components/ui/button";
import React from "react";

const LoginButton = () => {
    console.log(process.env.BACKEND_API_URL, "Regular Variable");
    console.log(process.env.NEXT_PUBLIC_BACKEND_API_URL, "Prefixes with NEXT_PUBLIC");
    return <Button>Login</Button>;
};

export default LoginButton;
