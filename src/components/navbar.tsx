"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import KVKKModal from "./kvkk-modal";

type MobileMenuType = {
    name: string;
    hasDropdown: boolean;
    href?: string;
    items?: {
        name: string;
        href?: string;
        isModal?: boolean;
    }[];
};

const menu = [
    {
        name: "Korporat",
        hasDropdown: true,
        items: [
            { name: "Tentang Kami", href: "/about-us" },
            // { name: "Our Dealers in Turkey", href: "/dealers" },
            { name: "Sertifikasi Halal", href: "/halal-certification" },
            { name: "Privacy Policy", isModal: true },
        ],
    },
    {
        name: "Produk",
        hasDropdown: true,
        items: [
            {
                name: "Produk Daging Ayam",
                href: "/product/daging-ayam",
            },
            { name: "Produk Daging Sapi", href: "/product/daging-sapi" },
            { name: "Produk Daging Domba", href: "/product/daging-domba" },
            { name: "Produk Olahan", href: "/product/olahan" },
            { name: "Katalog Produk", href: "/product/product-catalogue" },
        ],
    },
    // {
    //     name: "Blog",
    //     hasDropdown: false,
    //     href: "/blogs",
    // },
    {
        name: "Hubungi Kami",
        hasDropdown: true,
        items: [
            { name: "Hubungi Kami", href: "/contact/contact-us" },
            {
                name: "Saran/Komplain",
                href: "/contact/suggestion-complaints",
            },
            // { name: "Human Resources", href: "/contact/human-resources" },
        ],
    },
];

const mobileMenu: MobileMenuType[] = [
    {
        name: "Home",
        hasDropdown: false,
        href: "/",
    },
    ...menu,
];

export default function Navbar() {
    const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
    const [isKVKKModalOpen, setIsKVKKModalOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const heroSection =
                document.querySelector("[data-hero]") ||
                document.querySelector(".hero");
            if (heroSection) {
                const heroBottom = heroSection.getBoundingClientRect().bottom;
                setIsScrolled(heroBottom <= 0);
            } else {
                setIsScrolled(window.scrollY > 100);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    const handleDropdownToggle = (index: number) => {
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    const handleMouseEnter = (index: number) => {
        if (menu[index].hasDropdown && window.innerWidth >= 768) {
            setActiveDropdown(index);
        }
    };

    const handleMouseLeave = () => {
        if (window.innerWidth >= 768) {
            setActiveDropdown(null);
        }
    };

    const handleItemClick = (item: { isModal?: boolean }) => {
        if (item.isModal) {
            setIsKVKKModalOpen(true);
            setActiveDropdown(null);
            setIsMobileMenuOpen(false);
        } else {
            setActiveDropdown(null);
            setIsMobileMenuOpen(false);
        }
    };

    const closeModal = () => {
        setIsKVKKModalOpen(false);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setActiveDropdown(null);
    };

    return (
        <>
            <div
                className={`max-w-screen mx-auto h-fit w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
                    isScrolled
                        ? "bg-black/95"
                        : "bg-gradient-to-b from-[rgba(0,0,0,0.9)] to-[rgba(0,0,0,0)]"
                }`}
            >
                <div className="max-w-[1920px] flex mx-auto w-full justify-between items-center py-5 px-4 md:px-10">
                    <div className="flex items-center justify-between md:justify-normal w-full md:w-auto gap-10">
                        <Link
                            href="/"
                            className="relative aspect-[1.5/1] lg:w-24 w-16 z-60"
                        >
                            <Image
                                src={"/icons/logo.svg"}
                                alt="logo"
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </Link>
                        <button
                            className="md:hidden p-2 text-white z-60 relative"
                            onClick={toggleMobileMenu}
                            aria-label="Toggle menu"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className={`transition-transform duration-200 ${
                                    isMobileMenuOpen ? "rotate-90" : ""
                                }`}
                            >
                                {isMobileMenuOpen ? (
                                    <path
                                        d="M18 6L6 18M6 6L18 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                ) : (
                                    <path
                                        d="M3 12H21M3 6H21M3 18H21"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                )}
                            </svg>
                        </button>
                        <div className="hidden md:flex gap-10 items-center relative">
                            {menu.map((val, index) => (
                                <div
                                    key={index}
                                    className="relative"
                                    onMouseEnter={() => handleMouseEnter(index)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <div
                                        className="flex gap-2.5 items-center cursor-pointer py-2"
                                        onClick={() => {
                                            if (val.hasDropdown) {
                                                handleDropdownToggle(index);
                                            }
                                        }}
                                    >
                                        {val.hasDropdown ? (
                                            <p
                                                className={`${
                                                    activeDropdown === index
                                                        ? "text-[#E8B556]"
                                                        : "text-white"
                                                } text-urbanist font-normal hover:text-[#E8B556] transition-colors duration-200`}
                                            >
                                                {val.name}
                                            </p>
                                        ) : (
                                            <Link
                                                href={"#"}
                                                className={`text-white text-urbanist font-normal hover:text-[#E8B556] transition-colors duration-200`}
                                            >
                                                {val.name}
                                            </Link>
                                        )}
                                        {val.hasDropdown && (
                                            <svg
                                                width="12"
                                                height="12"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={`transition-transform duration-200 ${
                                                    activeDropdown === index
                                                        ? "rotate-180 "
                                                        : ""
                                                }`}
                                            >
                                                <path
                                                    d="M6 9L12 15L18 9"
                                                    stroke={
                                                        activeDropdown === index
                                                            ? "#E8B556"
                                                            : "white"
                                                    }
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </div>
                                    {val.hasDropdown &&
                                        activeDropdown === index && (
                                            <div className="absolute top-full left-0 pt-2">
                                                <div
                                                    className="bg-[#161616] border border-white rounded-[10px] shadow-lg"
                                                    style={{
                                                        width: "240px",
                                                        height: "fit",
                                                        paddingTop: "20px",
                                                        paddingRight: "20px",
                                                        paddingBottom: "20px",
                                                        paddingLeft: "20px",
                                                        gap: "10px",
                                                    }}
                                                >
                                                    <div className="flex flex-col gap-2.5 h-full">
                                                        {val.items?.map(
                                                            (
                                                                item,
                                                                itemIndex
                                                            ) => (
                                                                <div
                                                                    key={
                                                                        itemIndex
                                                                    }
                                                                >
                                                                    {item.isModal ? (
                                                                        <div
                                                                            className="text-white text-fraunces hover:text-[#E8B556] cursor-pointer py-2 px-2 rounded transition-all duration-200"
                                                                            onClick={() =>
                                                                                handleItemClick(
                                                                                    item
                                                                                )
                                                                            }
                                                                        >
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </div>
                                                                    ) : (
                                                                        <Link
                                                                            href={
                                                                                item.href ||
                                                                                "#"
                                                                            }
                                                                            className="text-white text-fraunces hover:text-[#E8B556] cursor-pointer py-2 px-2 rounded transition-all duration-200 block"
                                                                            onClick={() =>
                                                                                setActiveDropdown(
                                                                                    null
                                                                                )
                                                                            }
                                                                        >
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </Link>
                                                                    )}
                                                                </div>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block">
                        {/* <Link href="/contact/point-of-sales">
                            <button className="rounded-[40px] bg-white px-10 py-2.5 font-bold text-[#272727] cursor-pointer hover:bg-gray-100 transition-colors duration-200">
                                Kemitraan
                            </button>
                        </Link> */}
                    </div>
                </div>

                <div
                    className={`md:hidden fixed inset-0 w-screen h-screen transition-all duration-300 ease-in-out z-40 ${
                        isMobileMenuOpen
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                    }`}
                    style={{
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                    }}
                >
                    <div className="absolute inset-0 bg-black backdrop-blur-md" />

                    <div className="relative w-full h-full overflow-y-auto">
                        <div className="pt-20 px-4 pb-8 min-h-full">
                            {mobileMenu.map((val, index) => (
                                <div key={index} className="mb-2">
                                    {val.hasDropdown ? (
                                        <div>
                                            <div
                                                className="flex justify-between group items-center py-4 px-4 text-white cursor-pointer hover:bg-white/10 rounded-lg transition-colors duration-200"
                                                onClick={() =>
                                                    handleDropdownToggle(index)
                                                }
                                            >
                                                <span
                                                    className={`text-urbanist  ${
                                                        activeDropdown === index
                                                            ? "text-[#E8B556]"
                                                            : "text-white"
                                                    } group-hover:text-[#E8B556] font-normal text-lg`}
                                                >
                                                    {val.name}
                                                </span>
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className={`transition-transform duration-200 ${
                                                        activeDropdown === index
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                >
                                                    <path
                                                        d="M6 9L12 15L18 9"
                                                        stroke="white"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </div>
                                            {activeDropdown === index && (
                                                <div className="ml-4 mt-2 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                                    {val.items?.map(
                                                        (item, itemIndex) => (
                                                            <div
                                                                key={itemIndex}
                                                            >
                                                                {item.isModal ? (
                                                                    <div
                                                                        className="py-3 px-4 text-white text-fraunces hover:text-[#E8B556] cursor-pointer hover:bg-white/10 rounded-lg transition-all duration-200"
                                                                        onClick={() =>
                                                                            handleItemClick(
                                                                                item
                                                                            )
                                                                        }
                                                                    >
                                                                        {
                                                                            item.name
                                                                        }
                                                                    </div>
                                                                ) : (
                                                                    <Link
                                                                        href={
                                                                            item.href ||
                                                                            "#"
                                                                        }
                                                                        className="block py-3 px-4 text-white text-fraunces hover:text-[#E8B556] hover:bg-white/10 rounded-lg transition-all duration-200"
                                                                        onClick={() =>
                                                                            handleItemClick(
                                                                                item
                                                                            )
                                                                        }
                                                                    >
                                                                        {
                                                                            item.name
                                                                        }
                                                                    </Link>
                                                                )}
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            href={"#"}
                                            className="block py-4 px-4 text-white hover:text-[#E8B556] hover:bg-white/10 rounded-lg transition-all duration-200 text-lg"
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                        >
                                            {val.name}
                                        </Link>
                                    )}
                                </div>
                            ))}

                            <div className="mt-8 px-4">
                                {/* <Link
                                    href="/contact/point-of-sales"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <button className="w-full rounded-[40px] bg-gradient-to-r from-white to-gray-100 px-6 py-3 font-bold text-[#272727] cursor-pointer hover:from-gray-100 hover:to-gray-200 transition-all duration-200 shadow-lg">
                                        Kemitraan
                                    </button>
                                </Link> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isKVKKModalOpen && <KVKKModal closeModal={closeModal} />}
        </>
    );
}
