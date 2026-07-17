"use server";

type LoginState = {
    success: true;
    statusCode: number;
    message: string;
    data: {
        accessToken: string;
        refreshToken: string;
    };
};

export const loginAction = async (
    previousState: LoginState,
    formData: FormData,
) => {
    console.log("formData: ", formData);
    console.log(previousState);

    const email = formData.get("email");
    const password = formData.get("password");

    const payload = { email, password };

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/auth/login`, {
        method: "post",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = await res.json();

    console.log("Result", result);

    return result;
};
