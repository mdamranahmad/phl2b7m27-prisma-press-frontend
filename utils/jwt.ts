// "use server";

import jwt from "jsonwebtoken";

const tokenVarification = (token: string, secret: string) => {
    try {
        const varifiedToken = jwt.verify(token, secret);
        return {
            success: true,
            data: varifiedToken,
        };
    } catch (error: any) {
        console.log("Token Verification Failed: ", error);
        return {
            success: false,
            error: error.message,
        };
    }
};

export const jwtUtils = {
    tokenVarification,
};
