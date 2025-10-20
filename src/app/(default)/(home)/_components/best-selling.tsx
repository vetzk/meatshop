"use client";
import React, { useState } from "react";
import Image from "next/image";
import { carouselProducts } from "@/static/best-selling-carousel";
import Link from "next/link";

export default function BestSelling() {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
    const currentProduct = carouselProducts[currentIndex];

    const handleDotClick = (index: number) => {
        if (index === currentIndex || isTransitioning) return;

        setIsTransitioning(true);

        setTimeout(() => {
            setCurrentIndex(index);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 50);
        }, 300);
    };

    return (
        <section className="relative w-full min-h-[800px] lg:min-h-[750px] xl:min-h-[900px] sm:min-h-[900px] md:min-h-[1200px] overflow-hidden">
            <Image
                src={"/assets/banner-best.jpg"}
                alt="Best selling products banner"
                fill
                unoptimized
                className="object-cover"
            />

            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs pointer-events-none"></div>

            <div className="absolute inset-0 flex flex-col gap-4 md:gap-8 lg:gap-12 xl:gap-16 p-4 md:p-6 lg:p-8 xl:pt-10 xl:px-20 overflow-y-auto">
                <div className="pt-4 md:pt-6 lg:pt-0 flex-shrink-0">
                    <h2 className="text-poppins text-white text-lg md:text-xl">
                        Penjualan Produk Terbaik
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row px-4 sm:px-10 lg:px-32 gap-8 md:gap-10 lg:gap-10 justify-center items-center flex-1 min-h-0">
                    <div
                        className={`w-full lg:w-2/3 flex flex-col justify-center items-center gap-4 md:gap-6 lg:gap-8 order-2 lg:order-1 transition-all duration-300 ease-in-out ${
                            isTransitioning
                                ? "opacity-0 transform translate-y-4"
                                : "opacity-100 transform translate-y-0"
                        }`}
                    >
                        <h1 className="max-w-[630px] font-normal text-fraunces text-center lg:text-start text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-tight">
                            {currentProduct.title}
                        </h1>

                        <div className="max-h-[200px] md:max-h-[300px] lg:max-h-none overflow-y-auto scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-transparent">
                            <p className="text-poppins text-center lg:text-start text-white text-sm md:text-base leading-6 md:leading-7 lg:leading-[30px] max-w-2xl px-2">
                                {currentProduct.description}
                            </p>
                        </div>
                    </div>

                    <div
                        className={`w-full sm:w-2/3 md:w-1/2 lg:w-1/3 flex flex-col items-center gap-4 md:gap-6 lg:gap-8 order-1 lg:order-2 flex-shrink-0 transition-all duration-300 ease-in-out ${
                            isTransitioning
                                ? "opacity-0 transform scale-95"
                                : "opacity-100 transform scale-100"
                        }`}
                    >
                        <div className="relative aspect-[0.8/1] h-64 sm:h-64 md:h-80 lg:h-[350px] xl:h-[450px] lg:w-full w-44 lg:max-w-none">
                            <Image
                                src={currentProduct.image}
                                alt={`${currentProduct.title} product image`}
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                        <div className="flex items-center gap-3 md:gap-[15px]">
                            {carouselProducts.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleDotClick(index)}
                                    disabled={isTransitioning}
                                    className={`rounded-full w-2.5 h-2.5 border-white border flex justify-center items-center border-solid transition-all duration-200 hover:scale-110 ${
                                        isTransitioning
                                            ? "cursor-not-allowed opacity-50"
                                            : "cursor-pointer"
                                    }`}
                                >
                                    {currentIndex === index && (
                                        <div className="rounded-full h-[5px] w-[5px] bg-[#E8B556]" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-center items-center pb-4 md:pb-6 lg:pb-0 flex-shrink-0">
                    <Link
                        href={carouselProducts[currentIndex].path}
                        className="bg-[#DF0C13] hover:bg-transparent border border-transparent hover:border-white px-6 md:px-8 lg:px-10 py-3 md:py-4 lg:py-[15px] rounded-[10px] transition-colors"
                    >
                        <p className="text-fraunces text-white font-semibold text-sm md:text-base">
                            Lihat Produk
                        </p>
                    </Link>
                </div>
            </div>

            <style jsx global>{`
                .scrollbar-thin::-webkit-scrollbar {
                    width: 4px;
                }
                .scrollbar-thin::-webkit-scrollbar-track {
                    background: transparent;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 2px;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.5);
                }
            `}</style>
        </section>
    );
}
