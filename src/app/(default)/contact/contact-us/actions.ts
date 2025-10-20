"use server";

import { IContactUs } from "@/types/contact-us";

export async function submitContactUsForm(data: IContactUs) {
    try {
        const url = `${process.env.API_LINK}/contact-us`;
        const options = {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        };

        const response = await fetch(url, options);
        if (response.ok) {
            return {
                success: true,
                message: "Your message has been sent successfully.",
            };
        }

        throw new Error("Failed to send message, please try again.");
    } catch (error) {
        return {
            success: false,
            message:
                (error as Error).message ||
                "Something went wrong, please try again.",
        };
    }
}
