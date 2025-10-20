import React from "react";
import Image from "next/image";
import { productCategoryList } from "@/static/product";
import Link from "next/link";

export default function Products() {
    return (
        <section className="w-full sm:p-20 p-10 bg-white">
            <div className="w-full flex flex-col gap-5">
                <div className="flex sm:flex-row flex-col sm:gap-0 gap-10 sm:justify-between items-center text-black">
                    <p className="text-fraunces text-3xl">Produk</p>
                    <p className="text-poppins text-center">
                        Rasa dari <span className="font-bold">Turki</span> siap
                        dikirim ke pintu rumahmu.
                    </p>
                </div>
                <div className="w-full flex sm:flex-row flex-col items-start gap-[30px]">
                    {productCategoryList.map((value, index) => (
                        <Link
                            href={value.path}
                            key={index}
                            className="flex flex-col gap-5 w-full sm:w-1/3 sm:flex-1 group"
                        >
                            <div className="relative w-full lg:h-[230px] xl:h-[300px] 2xl:h-[350px] 3xl:h-[485px] aspect-[6/7]">
                                <Image
                                    src={value.image}
                                    alt="product-1"
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                                {/* <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
                                    <div className="relative h-64 md:h-16 lg:h-[100px] xl:h-[200px] aspect-square">
                                        <Image
                                            src={value.image}
                                            alt={`product-${index + 1}`}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>
                                    <p className=" sm:text-base xl:text-xl text-white text-center text-fraunces">
                                        Produk <br /> {value.name}
                                    </p>
                                </div> */}
                            </div>
                            <p className="text-black sm:text-start lg:text-sm xl:text-base text-center text-poppins group-hover:text-[#DF0C13]">
                                {value.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
