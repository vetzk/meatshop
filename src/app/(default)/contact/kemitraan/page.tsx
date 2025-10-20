import React from "react";
import Container from "@/components/container";
import Image from "next/image";
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumbs";

const posField = [
    {
        title: "Full Name",
        field: (
            <input className="w-full px-3 py-2 border border-gray-300 focus:outline-none" />
        ),
    },

    {
        title: "Email",
        field: (
            <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
            />
        ),
    },

    {
        title: "Subject: Point of Sales Request",
        field: (
            <input className="w-full px-3 py-2 border border-gray-300 focus:outline-none" />
        ),
    },
];

export default function PointOfSalesPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <div className="relative aspect-[21/7]">
                    <Image
                        src={"/assets/pos-banner.jpg"}
                        alt="banner"
                        fill
                        unoptimized
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/100 from-0% to-transparent to-50%"></div>
                </div>
                <div className="lg:p-20 p-8 bg-white flex flex-col lg:gap-20 gap-10">
                    <DynamicBreadcrumb />
                    <div className="flex flex-col gap-10">
                        <div className="w-full flex gap-10">
                            <div className="w-full flex flex-col gap-10">
                                <div className="flex flex-col gap-5">
                                    <p className="text-fraunces text-[#DF0C13] text-3xl">
                                        Kemitraan
                                    </p>
                                    <p className="text-urbanist text-[#161616]">
                                        Jadilah mitra kami dengan mengisi form
                                        di bawah ini.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-col gap-2.5">
                                        <div className="flex flex-col gap-2.5">
                                            {posField.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className="flex flex-col gap-2.5"
                                                >
                                                    <label className="text-urbanist text-[#161616]">
                                                        {item.title}
                                                    </label>
                                                    {item.field}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex flex-col gap-2.5">
                                            <label className="text-urbanist text-[#161616]">
                                                Enter your{" "}
                                                <span className="font-bold">
                                                    application location
                                                </span>{" "}
                                                and{" "}
                                                <span className="font-bold">
                                                    company information.
                                                </span>
                                            </label>
                                            <textarea
                                                rows={5}
                                                className="w-full px-3 resize-none py-2 border border-gray-300 focus:outline-none"
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="w-full flex items-end justify-end">
                                        <button
                                            type="submit"
                                            className="w-fit px-5 py-2.5 cursor-pointer bg-[#DF0C13] text-fraunces text-white font-semibold rounded-[10px] focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200"
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
}
