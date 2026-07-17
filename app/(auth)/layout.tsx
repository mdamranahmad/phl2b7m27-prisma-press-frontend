import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <div>AuthLayout is special layout for routes in Auth Directory</div>
            {children}
        </>
    );
};

export default AuthLayout;
