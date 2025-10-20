import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    return (
        <div className="max-w-screen mx-auto h-fit w-full">
            <div className="max-w-[1920px] flex flex-col mx-auto">
                <div className="w-full min-h-screen">
                    <div className="relative w-full min-h-screen aspect-video">
                        <Image
                            src={"/assets/footer-image.jpg"}
                            alt="banner"
                            fill
                            unoptimized
                            className="object-cover"
                        />
                        <div className="absolute inset-0 flex justify-center items-center">
                            <div className="w-[85%] flex flex-col justify-center items-center gap-5">
                                {" "}
                                <p className="text-fraunces font-light xl:text-[100px] lg:text-[80px] text-[32px] text-center 2xl:text-start text-white tracking-normal">
                                    Halal, Alami,{" "}
                                    <span className="font-semibold">
                                        Nikmat.
                                    </span>
                                </p>
                                <p className="text-poppins text-center text-white lg:text-xl text-base">
                                    Lokasi di seluruh Asia. Dari peternakan
                                    hingga siap saji di meja Anda, kami hadir di
                                    lebih dari 100+ lokasi.{" "}
                                    <br className="lg:flex hidden" />
                                    Dipercaya oleh berbagai pusat pendidikan di
                                    seluruh Asia untuk menyediakan hidangan
                                    halal terbaik.
                                </p>
                                <Link
                                    href="/halal-certification"
                                    className="w-fit flex items-center relative bg-[#DF0C13] py-2 px-4 md:py-2.5 md:px-8 rounded-[10px] gap-2 md:gap-2.5"
                                >
                                    {" "}
                                    {/* <Image
                                        src={"/icons/map-pin.svg"}
                                        alt="pin"
                                        width={20}
                                        height={25}
                                        unoptimized
                                    /> */}
                                    <p className="font-semibold text-white text-fraunces text-sm md:text-base">
                                        Sertifikasi Halal
                                    </p>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full relative lg:aspect-[6/2] xl:aspect-[6/1] md:aspect-[4/3] aspect-[9/12]">
                    <Image
                        src={"/assets/texture-foot.jpg"}
                        alt="texture"
                        fill
                        unoptimized
                        className="object-cover"
                    />
                    <div className="absolute inset-0 lg:px-20 pt-10 bg-black/50 flex lg:flex-row flex-col items-center gap-10">
                        <div className="w-20 h-20 md:w-auto flex flex-row justify-center items-center gap-5 md:gap-10">
                            <Image
                                src={"/assets/logo-footer.png"}
                                alt="logo-footer"
                                width={185}
                                height={125}
                                unoptimized
                            />
                            <Image
                                src={"/icons/halal-footer.svg"}
                                alt="logo-footer"
                                width={185}
                                height={125}
                                unoptimized
                            />
                            <Image
                                src={"/icons/halal-qr.svg"}
                                alt="logo-footer"
                                width={185}
                                height={125}
                                unoptimized
                            />
                        </div>
                        <div className="w-full flex flex-col justify-center items-center lg:justify-end lg:items-end gap-10">
                            <div className="flex  gap-10 lg:gap-20 lg:flex-row flex-col items-center">
                                <div className="flex gap-5 items-center text-fraunces">
                                    {/* <p className="text-white">Products</p> */}
                                    {/* <p className="text-white">Blog</p> */}
                                    {/* <p className="text-white">Communication</p> */}
                                </div>
                                <div className="flex flex-col lg:justify-start lg:items-end justify-center items-center gap-5">
                                    <p className="w-full text-start text-fraunces text-white">
                                        Ikuti Kami di:
                                    </p>
                                    <div className="flex gap-5 items-center">
                                        {/* <Image
                                            src={"/icons/twitter.svg"}
                                            alt="twitter"
                                            width={40}
                                            height={40}
                                            unoptimized
                                        /> */}
                                        <Link
                                            target="_blank"
                                            href={
                                                "https://api.whatsapp.com/send?phone=628112641453"
                                            }
                                        >
                                            <FaWhatsapp
                                                size={40}
                                                color="white"
                                            />
                                        </Link>
                                        <Link
                                            target="_blank"
                                            href={
                                                "https://www.instagram.com/torosfarmindonesia/"
                                            }
                                        >
                                            <Image
                                                src={"/icons/ig.svg"}
                                                alt="twitter"
                                                width={40}
                                                height={40}
                                                unoptimized
                                            />
                                        </Link>
                                        <Link
                                            target="_blank"
                                            href={
                                                "https://www.facebook.com/people/Toros/pfbid0UDBDuzCA7FF5gsYdBHTRGAxSjuYTs2vPXtCKbnfU6DmPFnmCd2UpFkx6wig6MyFQl/"
                                            }
                                        >
                                            <Image
                                                src={"/icons/fb.svg"}
                                                alt="twitter"
                                                width={40}
                                                height={40}
                                                unoptimized
                                            />
                                        </Link>
                                        <Image
                                            src={"/icons/youtube.svg"}
                                            alt="twitter"
                                            width={40}
                                            height={40}
                                            unoptimized
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="lg:px-0 px-5">
                                <p className="text-poppins text-white text-center lg:text-right">
                                    Copyright Toros Farm Indonesia 2025 All
                                    Rights Reserved
                                    {/* <br className="lg:flex hidden" /> */}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
