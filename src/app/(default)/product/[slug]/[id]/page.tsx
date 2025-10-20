import React from "react";
import Container from "@/components/container";
import Image from "next/image";
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumbs";
import { productSpec } from "@/static/product";

export default function ProductDetailsPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <div className="relative aspect-[21/7]">
                    <Image
                        src={"/assets/product-banner.jpg"}
                        alt="banner"
                        fill
                        unoptimized
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/100 from-0% to-transparent to-50%"></div>
                </div>
                <div className="lg:p-20 p-10 bg-white flex flex-col gap-5">
                    <DynamicBreadcrumb />
                    <div className="flex lg:flex-row flex-col gap-10 lg:gap-20">
                        <div className="lg:w-1/3 w-full relative 2xl:h-[480px] lg:aspect-[6/7] aspect-square">
                            <Image
                                src={"/assets/texture.jpg"}
                                alt="product-1"
                                fill
                                unoptimized
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
                                <div>
                                    <Image
                                        src={"/assets/deli.png"}
                                        alt={`product-1`}
                                        width={280}
                                        height={280}
                                        unoptimized
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-2/3 w-full flex flex-col gap-10">
                            <div className="flex flex-col gap-5">
                                <p className="text-fraunces text-[#DF0C13] text-3xl">
                                    Veal Kengel Sausage
                                </p>
                                <p className="text-[#161616]">
                                    Sosis, salah satu cita rasa tak tergantikan
                                    dari produk daging olahan, dikembangkan
                                    dengan memberikan perhatian khusus pada
                                    kelezatan daging sapi. Produk klasik Toros Farm ini dibuat dengan formula khusus dan
                                    diproduksi melalui proses perlakuan panas.
                                </p>
                            </div>
                            <div className="flex lg:flex-row flex-col items-center gap-5">
                                <div className="w-full flex gap-5 items-center border border-[#161616] px-5 py-5">
                                    <div className="relative">
                                        <Image
                                            src={"/icons/weight-red.svg"}
                                            alt="weight"
                                            width={35}
                                            unoptimized
                                            height={30}
                                        />
                                    </div>
                                    <p className="text-black text-poppins font-semibold">
                                        Berat: 500 Gram
                                    </p>
                                </div>
                                <div className="w-full flex gap-5 items-center border border-[#161616] px-5 py-5">
                                    <div className="relative">
                                        <Image
                                            src={"/icons/shelf-red.svg"}
                                            alt="weight"
                                            width={25}
                                            unoptimized
                                            height={30}
                                        />
                                    </div>
                                    <p className="text-black text-poppins font-semibold">
                                        Masa Simpan: 6 Bulan
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col border">
                                <div className="flex justify-center items-center py-5 text-sm lg:text-xl bg-[#DF0C13]">
                                    <p className="text-white text-fraunces">
                                        Nilai Gizi dan Energi (Per 100 Gram)
                                    </p>
                                </div>
                                {productSpec.map((value, index) => (
                                    <div key={index} className="flex">
                                        <div
                                            className={`w-1/2 border border-[#161616] ${
                                                index % 2 === 0
                                                    ? "bg-[#F5F5F5]"
                                                    : ""
                                            } flex justify-center items-center px-2.5 py-5`}
                                        >
                                            <p className="text-center sm:text-base text-sm text-poppins font-semibold">
                                                {value.title}
                                            </p>
                                        </div>
                                        <div
                                            className={`w-1/2 border border-[#161616] ${
                                                index % 2 === 0
                                                    ? "bg-[#F5F5F5]"
                                                    : ""
                                            } flex justify-center items-center px-2.5 py-5`}
                                        >
                                            <p className="text-center sm:text-base text-sm text-poppins font-semibold">
                                                {value.value}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
}
