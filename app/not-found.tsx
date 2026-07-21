import Link from "next/link";


const notFound = () => {
    return (
        <>
            <h2>Not Found</h2>
            <p>Could not find requested resources.</p>
            <Link href="/">Return Home</Link>
        </>
    );
};

export default notFound;
