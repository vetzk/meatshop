import Container from "@/components/container";
import React from "react";
import Image from "next/image";
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumbs";
import SuggestionComplaintsForm from "./_components/suggestion-complaints-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Toros Farm | Suggestion Complaints",
    description: "We value your feedback",
};

export default function SuggestionComplaintsPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <div className="relative aspect-[21/9] sm:aspect-[21/8] md:aspect-[21/7]">
                    <Image
                        src={"/assets/contact-us-banner.jpg"}
                        alt="banner"
                        fill
                        unoptimized
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/100 from-0% to-transparent to-50%"></div>
                </div>

                <div className="p-4 sm:p-6 md:p-10 lg:p-16 xl:p-20 bg-white flex flex-col gap-8 sm:gap-12 md:gap-16 lg:gap-20">
                    <DynamicBreadcrumb />

                    <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
                        <div className="w-full flex flex-col lg:flex-row gap-8 md:gap-10">
                            <div className="w-full lg:w-1/2 flex flex-col gap-6 sm:gap-8 md:gap-10">
                                <div className="flex flex-col gap-4 sm:gap-5">
                                    <p className="text-fraunces text-[#DF0C13] text-2xl sm:text-3xl">
                                        Saran / Komplain
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        Jl. Pemuda No.23, RT.8/RW.4, Rawamangun,
                                        Kec. Pulo Gadung, Kota Jakarta Timur,
                                        Daerah Khusus Ibukota Jakarta 13220
                                    </p>
                                    <p className="text-sm sm:text-base">
                                        Email:{" "}
                                        <span className="text-[#DF0C13] font-bold">
                                            torosfarmindonesia@gmail.com
                                        </span>
                                    </p>
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        Kamu bisa mengirim kritik dan saran
                                        anda, sugesti dan rekomendasi
                                        menggunakan formulir di bawah.
                                    </p>
                                </div>
                                <SuggestionComplaintsForm />
                            </div>
                            <div className="w-full lg:w-1/2 flex flex-col gap-3 sm:gap-2.5">
                                <p className="text-urbanist text-[#161616] text-sm sm:text-base">
                                    You can navigate to our office by clicking
                                    here.
                                </p>
                                <div className="relative w-full aspect-video">
                                    <Image
                                        src={"/assets/map.jpg"}
                                        alt="map"
                                        fill
                                        unoptimized
                                        className="object-cover border border-[#161616]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
}
