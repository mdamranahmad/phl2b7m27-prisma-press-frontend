// "use client";
const NewsByIdPage = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;

    return <div>Reading News: {id}</div>;
};

export default NewsByIdPage;
