import Link from "next/link";
import React from "react";

const AuthorPage = () => {
    return (
        <>
            <div>
                Home Page: <Link href={"/"}>Home</Link>
            </div>
            <div>
                Blogs Page: <Link href={"/blogs"}>Blogs</Link>
            </div>
            <div>Author Page</div>
        </>
    );
};

export default AuthorPage;
