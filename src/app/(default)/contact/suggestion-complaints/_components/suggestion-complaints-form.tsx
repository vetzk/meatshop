"use client";
import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { SuggestionComplaintsSchema } from "../_schemas/suggestion-complaints-schemas";
import { submitSuggestionComplaintsForm } from "../actions";

export default function SuggestionComplaintsForm() {
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();

    const form = useForm<z.infer<typeof SuggestionComplaintsSchema>>({
        resolver: zodResolver(SuggestionComplaintsSchema),
        defaultValues: {
            name: "",
            surname: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
    });

    const onSubmit = useCallback(
        async (data: z.infer<typeof SuggestionComplaintsSchema>) => {
            try {
                setLoading(true);
                const response = await submitSuggestionComplaintsForm(data);
                if (response.success) {
                    toast.success(response.message);
                    form.reset();
                    router.refresh();
                } else {
                    toast.error(response.message);
                }
            } catch (error) {
                toast.error(
                    (error as Error).message ||
                        "Something went wrong, please try again."
                );
            } finally {
                setLoading(false);
            }
        },
        [form, router]
    );

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col gap-4 sm:gap-5"
            >
                <div className="flex flex-col gap-2.5">
                    <div className="h-fit grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-3 sm:gap-y-2.5">
                        <FormField
                            name="name"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[#161616] text-sm sm:text-base font-medium">
                                                Nama
                                            </label>
                                            <input
                                                {...field}
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                            />
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="surname"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[#161616] text-sm sm:text-base font-medium">
                                                Nama Belakang
                                            </label>
                                            <input
                                                {...field}
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                            />
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="email"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[#161616] text-sm sm:text-base font-medium">
                                                Email
                                            </label>
                                            <input
                                                {...field}
                                                type="email"
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                            />
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="phone"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[#161616] text-sm sm:text-base font-medium">
                                                Nomor Telefon
                                            </label>
                                            <input
                                                {...field}
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                            />
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        name="subject"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="flex flex-col gap-2 mt-2">
                                        <label className="text-[#161616] text-sm sm:text-base font-medium">
                                            Subyek
                                        </label>
                                        <input
                                            {...field}
                                            className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                        />
                                    </div>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="message"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[#161616] text-sm sm:text-base font-medium">
                                            Pesan
                                        </label>
                                        <textarea
                                            {...field}
                                            rows={4}
                                            className="w-full px-3 resize-none py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors rounded-md"
                                        ></textarea>
                                    </div>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                <div className="w-full flex items-end justify-center sm:justify-end mt-2">
                    <button
                        type="submit"
                        className="w-full sm:w-fit px-6 py-3 cursor-pointer bg-[#DF0C13] hover:bg-[#C70B12] text-fraunces text-white font-semibold rounded-[10px] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#DF0C13] transition duration-200"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin h-4 w-4" />
                        ) : (
                            "Kirim Pesan"
                        )}
                    </button>
                </div>
            </form>
        </Form>
    );
}
