import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section data-hero className="hero w-full lg:min-h-screen">
            <div className="relative aspect-[4/5] lg:aspect-video">
                <Image
                    src={"/assets/main-banner.png"}
                    alt="banner"
                    fill
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 flex bg-black/30 md:bg-transparent justify-start items-center">
                    <div className="w-full lg:max-w-[726px] md:w-[65%] flex justify-start items-start p-4 md:p-6 lg:p-10">
                        <div className="p-4 md:p-6 lg:p-10 flex flex-col gap-4 md:gap-6 lg:gap-10 sm:justify-start justify-center sm:items-start items-center ">
                            <h1 className="text-center sm:text-start text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[80px] text-white leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-[80px] text-fraunces font-normal">
                                Kualitas Top, Rasa
                                <span className="text-[#E8B556]">
                                    {" "}
                                    Autentik
                                </span>
                            </h1>

                            <Link
                                href="https://www.google.com/maps/place/Dapur+Turki/@-6.1930802,106.8826982,17z/data=!3m1!4b1!4m16!1m9!4m8!1m0!1m6!1m2!1s0x2e69f512d42c11f7:0xbc5b6531cfbc6e1e!2sDapur+Turki,+Jalan+Pemuda,+RT.8%2FRW.4,+Rawamangun,+East+Jakarta+City,+Jakarta!2m2!1d106.8852785!2d-6.1930802!3m5!1s0x2e69f512d42c11f7:0xbc5b6531cfbc6e1e!8m2!3d-6.1930802!4d106.8852785!16s%2Fg%2F11srzkv3xs?entry=ttu&g_ep=EgoyMDI1MDkwNy4wIKXMDSoASAFQAw%3D%3D"
                                className="w-fit flex items-center relative bg-[#DF0C13] py-2 px-4 md:py-2.5 md:px-5 rounded-[10px] gap-2 md:gap-2.5"
                                target="_blank"
                            >
                                <Image
                                    src={"/icons/map-pin.svg"}
                                    alt="pin"
                                    width={20}
                                    height={25}
                                    unoptimized
                                    className="w-4 h-5 md:w-5 md:h-[25px]"
                                />
                                <p className="font-semibold text-white text-fraunces text-sm md:text-base">
                                    Lokasi Terdekat
                                </p>
                            </Link>

                            <p className="leading-6 md:leading-7 lg:leading-[30px] text-white sm:text-start text-center text-inter text-sm md:text-base max-w-md lg:max-w-lg">
                                Tersedia sekarang di toko seputar
                                <span className="font-bold"> Jakarta</span>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
