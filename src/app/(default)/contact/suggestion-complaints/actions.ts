"use server";

import { IContactUs } from "@/types/contact-us";

export async function submitSuggestionComplaintsForm(data: IContactUs) {
    try {
        const url = `${process.env.API_LINK}/suggestions-and-complaints`;
        const options = {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        };

        const response = await fetch(url, options);
        const jsondata = await response.json();

        if (response.ok) {
            return {
                success: true,
                result: jsondata.data,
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
