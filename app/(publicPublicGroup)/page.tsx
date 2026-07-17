import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
    console.log("Root Route!");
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
