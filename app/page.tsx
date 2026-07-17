import Image from "next/image";
import Link from "next/link";
import LikeButton from "./ui/likeButton";

export default function Home() {
    console.log("Root Route!")
    return (
        <>
            <h1>Hello Next.js!</h1>
            <div>
                Blog page <Link href={"/blogs"}>Blogs</Link>
            </div>
            <div>
                Author page <Link href={"/blogs/authors"}>Authors</Link>
            </div>
            {/* <button onClick={()=> {}}>Click</button> */}
            <LikeButton/>
        </>
    );
}
