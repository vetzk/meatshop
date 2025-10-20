"use client";
import React, { useState } from "react";
import Image from "next/image";

const accordionList = [
    {
        title: "Tradisional",
        subtitle: "dan Halal",
        description:
            "Disembelih secara manual satu per satu tanpa elektro-shock, disertai pembacaan basmalah.",
        image: "/assets/accordion-image-1.jpg",
        icon: "/icons/halal.svg",
    },
    {
        title: "Metode Pencabutan",
        subtitle: "Bulu Kering",
        description: "Proses produksi halal 100% dimulai dari awal.",
        image: "/assets/accordion-image-2.jpg",
        icon: "/icons/hand.svg",
    },
    {
        title: "Produk",
        subtitle: "Alami",
        description: "Ayam hidup di lingkungan alami dengan pakan 100% nabati.",
        image: "/assets/accordion-image-3.jpg",
        icon: "/icons/Group 1.svg",
    },
    {
        title: "Cita Rasa Sesuai",
        subtitle: "Lidah Turki",
        description: "Ayam kampung diperkaya dengan rempah khas rasa Turki.",
        image: "/assets/accordion-image-4.jpg",
        icon: "/icons/thumbs-up.svg",
    },
    {
        title: "Kesegaran dari",
        subtitle: "Produksi ke Meja",
        description: "Rantai dingin yang menjaga kesegaran produk.",
        image: "/assets/accordion-image-5.jpg",
        icon: "/icons/snow.svg",
    },
    {
        title: "100% Alami",
        subtitle: "Bebas Aditif",
        description:
            "Produk bebas bahan tambahan yang membahayakan kesehatan manusia.",
        image: "/assets/accordion-image-6.jpg",
        icon: "/icons/chemical.svg",
    },
];

export default function WhySection() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    return (
        <section className="w-full px-4 py-10 sm:p-10 lg:p-20 bg-white">
            <div className="w-full flex flex-col gap-3 sm:gap-4 md:gap-5">
                <p className="text-fraunces text-xl sm:text-2xl md:text-3xl text-black text-center lg:text-left">
                    Mengapa Toros Farm?
                </p>
                <div className="hidden xl:flex w-full gap-[26px] items-stretch">
                    {accordionList.map((value, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`relative h-[600px] cursor-pointer transition-all duration-300 ease-in-out ${
                                selectedIndex === index ? "flex-[2]" : "flex-1"
                            }`}
                        >
                            <Image
                                src={value.image}
                                alt="accordion-image"
                                fill
                                unoptimized
                                className="object-cover"
                            />
                            <div className="absolute inset-0 flex overflow-hidden">
                                <div className="w-full relative group p-10">
                                    <div
                                        className={`absolute z-30 transform transition-all duration-500 ease-out ${
                                            selectedIndex === index && index < 4
                                                ? "bottom-[140px] right-10"
                                                : selectedIndex === index &&
                                                  index >= 4
                                                ? "2xl:bottom-[110px] bottom-[140px] right-10"
                                                : "bottom-10 left-1/2 -translate-x-1/2 group-hover:scale-110 group-hover:-translate-y-2"
                                        } `}
                                        style={{
                                            transitionDelay:
                                                selectedIndex === index
                                                    ? "100ms"
                                                    : "0ms",
                                        }}
                                    >
                                        <Image
                                            src={value.icon}
                                            alt="icon"
                                            width={45}
                                            height={60}
                                            unoptimized
                                            className="transition-all duration-800"
                                        />
                                    </div>
                                    <div
                                        className={`flex flex-col justify-end h-full transition-all duration-700 ease-out ${
                                            selectedIndex === index
                                                ? "opacity-100"
                                                : "opacity-0 pointer-events-none"
                                        }`}
                                    >
                                        <div className="flex flex-col gap-2.5 z-20">
                                            <div
                                                className={`w-full max-w-[320px] transform transition-all duration-800 ease-out ${
                                                    selectedIndex === index
                                                        ? "translate-y-0 opacity-100"
                                                        : "translate-y-20 opacity-0"
                                                }`}
                                                style={{
                                                    transitionDelay:
                                                        selectedIndex === index
                                                            ? "200ms"
                                                            : "0ms",
                                                }}
                                            >
                                                <p className="text-inknut text-xl leading-[32px] text-white">
                                                    {value.title}
                                                </p>
                                                <p className="text-inknut text-xl leading-[32px] text-white">
                                                    {value.subtitle}
                                                </p>
                                            </div>
                                            <div
                                                className={`w-full max-w-[350px] transform transition-all duration-800 ease-out ${
                                                    selectedIndex === index
                                                        ? "translate-y-0 opacity-100"
                                                        : "translate-y-12 opacity-0"
                                                }`}
                                                style={{
                                                    transitionDelay:
                                                        selectedIndex === index
                                                            ? "400ms"
                                                            : "0ms",
                                                }}
                                            >
                                                <p className="text-poppins text-xl text-white">
                                                    {value.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/100 from-0% to-transparent to-50%" />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/100 from-0% to-transparent to-50%" />
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-t from-black/100 to-transparent transition-all duration-500 ease-out ${
                                            selectedIndex !== index
                                                ? "opacity-0 group-hover:opacity-100"
                                                : "opacity-0"
                                        }`}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="xl:hidden w-full">
                    <div className="xl:hidden">
                        <div className="flex flex-col gap-4">
                            {accordionList.map((value, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedIndex(index)}
                                    className={`relative w-full cursor-pointer overflow-hidden transition-all duration-300 ${
                                        selectedIndex === index
                                            ? "h-[350px]"
                                            : "h-[120px]"
                                    }`}
                                >
                                    <Image
                                        src={value.image}
                                        alt="accordion-image"
                                        fill
                                        unoptimized
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0">
                                        <div className="w-full h-full relative p-4 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div
                                                    className={`z-20 transition-all duration-300 ${
                                                        selectedIndex === index
                                                            ? "opacity-100"
                                                            : "opacity-90"
                                                    }`}
                                                >
                                                    <p
                                                        className={`text-inknut text-white leading-tight ${
                                                            selectedIndex ===
                                                            index
                                                                ? "text-lg"
                                                                : "text-base"
                                                        }`}
                                                    >
                                                        {value.title}
                                                    </p>
                                                    <p
                                                        className={`text-inknut text-white leading-tight ${
                                                            selectedIndex ===
                                                            index
                                                                ? "text-lg"
                                                                : "text-base"
                                                        }`}
                                                    >
                                                        {value.subtitle}
                                                    </p>
                                                </div>

                                                <div
                                                    className={`z-30 transition-all duration-300 ${
                                                        selectedIndex === index
                                                            ? "scale-110"
                                                            : "scale-100"
                                                    }`}
                                                >
                                                    <Image
                                                        src={value.icon}
                                                        alt="icon"
                                                        width={
                                                            selectedIndex ===
                                                            index
                                                                ? 40
                                                                : 30
                                                        }
                                                        height={
                                                            selectedIndex ===
                                                            index
                                                                ? 50
                                                                : 40
                                                        }
                                                        unoptimized
                                                        className="transition-all duration-300"
                                                    />
                                                </div>
                                            </div>

                                            {selectedIndex === index && (
                                                <div className="z-20 animate-fade-in">
                                                    <p className="text-poppins text-sm text-white leading-5">
                                                        {value.description}
                                                    </p>
                                                </div>
                                            )}

                                            <div
                                                className={`absolute inset-0 transition-all duration-300 ${
                                                    selectedIndex === index
                                                        ? "bg-gradient-to-t from-black/80 from-0% via-black/40 via-60% to-transparent to-100%"
                                                        : "bg-gradient-to-r from-black/60 from-0% to-transparent to-70%"
                                                }`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex lg:hidden flex-col gap-4">
                        {accordionList.map((value, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedIndex(index)}
                                className={`relative w-full cursor-pointer overflow-hidden transition-all duration-300 ${
                                    selectedIndex === index
                                        ? "h-[400px]"
                                        : "h-[140px]"
                                }`}
                            >
                                <Image
                                    src={value.image}
                                    alt="accordion-image"
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                                <div className="absolute inset-0">
                                    <div className="w-full h-full relative p-6 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div
                                                className={`z-20 transition-all duration-300 ${
                                                    selectedIndex === index
                                                        ? "opacity-100"
                                                        : "opacity-90"
                                                }`}
                                            >
                                                <p
                                                    className={`text-inknut text-white leading-tight ${
                                                        selectedIndex === index
                                                            ? "text-xl"
                                                            : "text-lg"
                                                    }`}
                                                >
                                                    {value.title}
                                                </p>
                                                <p
                                                    className={`text-inknut text-white leading-tight ${
                                                        selectedIndex === index
                                                            ? "text-xl"
                                                            : "text-lg"
                                                    }`}
                                                >
                                                    {value.subtitle}
                                                </p>
                                            </div>

                                            <div
                                                className={`z-30 transition-all duration-300 ${
                                                    selectedIndex === index
                                                        ? "scale-110"
                                                        : "scale-100"
                                                }`}
                                            >
                                                <Image
                                                    src={value.icon}
                                                    alt="icon"
                                                    width={
                                                        selectedIndex === index
                                                            ? 45
                                                            : 35
                                                    }
                                                    height={
                                                        selectedIndex === index
                                                            ? 55
                                                            : 45
                                                    }
                                                    unoptimized
                                                    className="transition-all duration-300"
                                                />
                                            </div>
                                        </div>

                                        {selectedIndex === index && (
                                            <div className="z-20 animate-fade-in">
                                                <p className="text-poppins text-base text-white leading-6">
                                                    {value.description}
                                                </p>
                                            </div>
                                        )}

                                        <div
                                            className={`absolute inset-0 transition-all duration-300 ${
                                                selectedIndex === index
                                                    ? "bg-gradient-to-t from-black/80 from-0% via-black/40 via-60% to-transparent to-100%"
                                                    : "bg-gradient-to-r from-black/60 from-0% to-transparent to-70%"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
