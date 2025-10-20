import React from "react";
import Image from "next/image";

export default function AboutUsHero() {
    return (
        <section
            data-hero
            className="hero w-full lg:min-h-screen pt-10 lg:pt-0"
        >
            <div className="relative w-full aspect-video">
                <Image
                    src={"/assets/cows.jpg"}
                    alt="banner"
                    fill
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 flex justify-center items-end pb-8 sm:pb-16 md:pb-20 lg:pb-28">
                    <div className="px-4 sm:px-6 md:px-8 lg:px-10 w-full">
                        <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                            <p className="text-fraunces text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-[80px] font-normal text-white leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-tight 2xl:leading-[80px] tracking-[0%] text-center">
                                Menyajikan Kualitas dari Generasi ke Generasi
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
