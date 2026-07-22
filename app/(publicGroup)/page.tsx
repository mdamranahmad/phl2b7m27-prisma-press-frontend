import { Button } from "@/components/ui/button";
import { getMe } from "@/service/getMe";
import Image from "next/image";
import Link from "next/link";

export default async function HomePage() {
    console.log("Root Route!");

    const user = await getMe();

    // console.log("user: ", user);
    return (
        <>
            <div>
                Hello NextJS
                <Button size={"default"} variant={"destructive"}>
                    ClickMe
                </Button>
            </div>
        </>
    );
}
