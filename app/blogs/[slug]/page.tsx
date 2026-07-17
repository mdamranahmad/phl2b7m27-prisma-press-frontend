import DislikeButton from "@/app/ui/dislikeButton";
import React from "react";

const BlogsSlugPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    
    const {slug} = await params;
    
    return <div>BlogsSlugPage: {slug}
    <DislikeButton blogSlug={slug}/>
    </div>;
};

export default BlogsSlugPage;
