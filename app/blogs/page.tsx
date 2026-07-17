import Link from "next/link";
import React from "react";
import { getBlogs } from "../service/getBlogs";
import { cacheLife, cacheTag } from "next/cache";

const BlogsPage = async () => {
    // "use cache";

    // cacheLife("hours");

    // cacheTag("posts");

    const blogs = await getBlogs();

    console.log(blogs);
    return (
        <>
            <div>
                Home Page: <Link href={"/"}>Home</Link>
            </div>
            <div>
                Author Page: <Link href={"/blogs/authors"}>author</Link>
            </div>
            <div>
                Blogs Page
                {blogs.map((blog: any) => (
                    <div key={blog.id}>
                        <h2>{blog.title}</h2>
                        <p>{blog.body}</p>
                    </div>
                ))}
            </div>
        </>
    );
};

export default BlogsPage;
