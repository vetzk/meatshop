import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumbs";
import React from "react";
import Container from "@/components/container";
import Image from "next/image";

const hrFieldLeft = [
    {
        title: "Nama Penuh",
        field: (
            <input
                placeholder="Name and Surname"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },

    {
        title: "Nomor Telefon",
        field: (
            <input
                placeholder="08xxxxxxxxxx"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },

    {
        title: "Email",
        field: (
            <input
                type="email"
                placeholder="example@mail.com"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },

    {
        title: "Tambahkan CV (PDF/DOC/CLS)",
        field: (
            <input
                type="file"
                accept=".pdf,.doc,.docx,.cls"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors file:mr-4 file:py-1 file:px-2 file:border-0 file:text-sm file:bg-[#DF0C13] file:text-white file:cursor-pointer"
            />
        ),
    },
    {
        title: "KVK Policy",
        field: (
            <input
                placeholder="example@mail.com"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },
];

const hrFieldRight = [
    {
        title: "Tanggal Lahir",
        field: (
            <input
                type="date"
                placeholder="Example: DD/MM/YYYY"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },
    {
        title: "Nomor Telefon Kedua",
        field: (
            <input
                placeholder="08xxxxxxxxxx"
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            />
        ),
    },
    {
        title: "Posisi",
        field: (
            <select className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors bg-white">
                <option value="">Pilih Posisi</option>
                <option value="developer">Human Resources</option>
                <option value="designer">Designer</option>
                <option value="manager">Manager</option>
            </select>
        ),
    },
    {
        title: "Pesan",
        field: (
            <textarea
                name=""
                id=""
                rows={5}
                placeholder="Your message here..."
                className="w-full px-3 resize-none py-2 border border-gray-300 focus:outline-none focus:border-[#DF0C13] transition-colors"
            ></textarea>
        ),
    },
];

export default function HumanResourcesPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <div className="relative aspect-[21/9] sm:aspect-[21/8] md:aspect-[21/7]">
                    <Image
                        src={"/assets/hr-banner.jpg"}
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
                        <div className="w-full">
                            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-10">
                                <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-2.5">
                                    {hrFieldLeft.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-2"
                                        >
                                            <label className="text-[#161616] text-sm sm:text-base">
                                                {item.title}
                                            </label>
                                            {item.field}
                                        </div>
                                    ))}
                                </div>
                                <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-2.5">
                                    {hrFieldRight.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col gap-2"
                                        >
                                            <label className="text-[#161616] text-sm sm:text-base">
                                                {item.title}
                                            </label>
                                            {item.field}
                                        </div>
                                    ))}
                                    <div className="flex items-start gap-3 mt-2">
                                        <input
                                            type="checkbox"
                                            id="kvkk-policy"
                                            className="h-4 w-4 mt-1 text-[#DF0C13] border-gray-300 rounded focus:ring-[#DF0C13] focus:ring-2"
                                        />
                                        <label
                                            htmlFor="kvkk-policy"
                                            className="text-[#161616] text-urbanist text-sm sm:text-base leading-relaxed cursor-pointer"
                                        >
                                            <span className="font-bold">
                                                Toros Farm KVKK Policy
                                            </span>{" "}
                                            - Saya sudah membaca dan menyetujui
                                            pernyataan ini.
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full flex items-end justify-center sm:justify-end mt-4">
                            <button
                                type="submit"
                                className="w-full sm:w-fit px-6 py-3 cursor-pointer bg-[#DF0C13] hover:bg-[#C70B12] text-fraunces text-white font-semibold rounded-[10px] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#DF0C13] transition duration-200"
                            >
                                Kirim Pesan
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
}
