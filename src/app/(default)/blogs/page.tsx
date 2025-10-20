import Container from "@/components/container";
import React from "react";
// import Image from "next/image";
// import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumbs";

export default function BlogsPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                {/* <div className="relative aspect-[21/7]">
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
                    <div className="flex flex-col gap-5">
                        <div className="flex lg:flex-row flex-col lg:gap-0 gap-5 justify-center lg:justify-between items-center text-black">
                            <p className="text-fraunces lg:text-start text-center text-[#DF0C13] text-3xl">
                                {categoryTitle}
                            </p>
                            <p className="text-poppins lg:text-start text-center">
                                Rasa dari{" "}
                                <span className="font-bold">Turki</span> siap
                                dikirim ke pintu rumahmu.
                            </p>
                        </div>
                        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-[30px]">
                            {productList.map((value, index) => (
                                <Link
                                    href={"/products/delicatessen/1"}
                                    key={index}
                                    className="flex flex-col gap-5 group"
                                >
                                    <div className="relative 2xl:h-[350px] 3xl:h-[485px] aspect-[6/7]">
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
                                                    src={value.image}
                                                    alt={`product-${index + 1}`}
                                                    width={280}
                                                    height={280}
                                                    unoptimized
                                                    className="group-hover:scale-105 transition-all duration-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-black sm:text-base text-sm text-poppins font-bold group-hover:text-[#DF0C13]">
                                        {value.title}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div> */}
            </div>
        </Container>
    );
}
