import React from "react";

const AuthorLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            AuthorLayout is a special layout available only for author route
            {children}
        </div>
    );
};

export default AuthorLayout;
