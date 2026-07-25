"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginAction } from "../_actions/authActions";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

const LoginForm = () => {
    const searchParams = useSearchParams();

    const redirecTo = searchParams.get("redirectTo") ?? "";

    const [state, action, pending] = useActionState(
        loginAction.bind(null, redirecTo),
        false,
    );

    // const router = useRouter();  // for client side navigation

    useEffect(() => {
        if (!state) return;
        // if (state.success) {
        //     toast.success(state.message || "Login Successful.");
        //     // router.push("/dashboard");   // for client side functional navigation
        // }
        if (!state.success) {
            toast.error(state.message || "Login Failed");
        }
    }, [state]);
    return (
        <form action={action} className="space-y-4">
            <Card className="p-5 space-y-4">
                <Input
                    name="email"
                    type="email"
                    placeholder="Enter Your Email"
                    required
                />
                <Input
                    name="password"
                    type="password"
                    placeholder="Enter Your Password"
                    required
                />
                <Button type="submit">
                    {pending ? "Submitting" : "Login"}
                </Button>
            </Card>
        </form>
    );
};

export default LoginForm;
