"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Download, X } from "lucide-react";
import dynamic from "next/dynamic";
import HTMLFlipBook from "react-pageflip";
import { certificateList } from "@/static/certification";

type FlipBookRef = {
    pageFlip: () => {
        flip: (page: number) => void;
        flipNext: () => void;
        flipPrev: () => void;
    };
};
const Document = dynamic(
    () => import("react-pdf").then((mod) => mod.Document),
    { ssr: false }
);
const Page = dynamic(() => import("react-pdf").then((mod) => mod.Page), {
    ssr: false,
});

// Set up the worker on client side only
if (typeof window !== "undefined") {
    import("react-pdf").then((pdfjs) => {
        pdfjs.pdfjs.GlobalWorkerOptions.workerSrc = new URL(
            "pdfjs-dist/build/pdf.worker.min.mjs",
            import.meta.url
        ).toString();
    });
}

export default function ProductCataloguePage() {
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
    const [numPages, setNumPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState<number>(0);
    const [isMounted, setIsMounted] = useState<boolean>(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const flipBookRef = useRef<FlipBookRef | null>(null);

    useEffect(() => {
        setIsMounted(true);
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const handleViewPdf = (pdfPath: string) => {
        setSelectedPdf(pdfPath);
        setCurrentPage(0);
    };

    const handleClosePdf = () => {
        setSelectedPdf(null);
        setCurrentPage(0);
        setNumPages(0);
    };

    const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
        setNumPages(numPages);
    };

    // const handleNextPage = () => {
    //     if (flipBookRef.current) {
    //         flipBookRef.current.pageFlip().flipNext();
    //     }
    // };

    // const handlePrevPage = () => {
    //     if (flipBookRef.current) {
    //         flipBookRef.current.pageFlip().flipPrev();
    //     }
    // };

    const onFlip = (e: { data: number }) => {
        setCurrentPage(e.data);
    };

    const handleSliderChange = (pageNum: number) => {
        if (flipBookRef.current) {
            flipBookRef.current.pageFlip().flip(pageNum);
        }
    };

    const getPageWidth = () => {
        if (typeof window === "undefined") return 500;
        if (window.innerWidth < 768) {
            return Math.min(window.innerWidth * 0.6, 350);
        }
        return Math.min(window.innerWidth * 0.23, 650);
    };

    const getPageHeight = () => {
        if (typeof window === "undefined") return 750;

        const reservedHeight = 120;
        const availableHeight = window.innerHeight - reservedHeight;

        if (window.innerWidth < 768) {
            return Math.min(availableHeight * 0.7, 600);
        }

        return Math.min(availableHeight * 0.8, 900);
    };

    const handleDownload = async (fileName: string, displayName: string) => {
        try {
            const downloadUrl = `/api/download?file=${encodeURIComponent(
                fileName
            )}&name=${encodeURIComponent(displayName)}`;

            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = displayName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error("Download failed:", error);
            window.open(fileName, "_blank");
        }
    };

    return (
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

            <div className="p-5 sm:p-10 md:p-20 bg-white flex flex-col gap-5">
                <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-[30px]">
                    {certificateList.map((value, index) => (
                        <div
                            key={index}
                            className="flex flex-col gap-3 md:gap-5 group cursor-pointer"
                        >
                            <div
                                onClick={() => handleViewPdf(value.path)}
                                className="relative w-full aspect-square lg:aspect-[6/7]"
                            >
                                <Image
                                    src={"/assets/texture.jpg"}
                                    alt="product-1"
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
                                    <div className="top-2 right-2 absolute lg:w-7 w-4">
                                        <Image
                                            src="/icons/pdf-icon.svg"
                                            alt="pdf"
                                            width={28}
                                            unoptimized
                                            height={28}
                                            className="group-hover:scale-105 transition-all duration-300"
                                        />
                                    </div>
                                    <div className="w-32 h-32 lg:w-72 lg:h-72">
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
                            <div className="flex justify-between items-center">
                                <p className="text-sm md:text-base text-black font-bold group-hover:text-[#DF0C13]">
                                    {value.title}
                                </p>
                                <Download
                                    className="w-5 h-5 md:w-6 md:h-6 group-hover:text-[#DF0C13]"
                                    onClick={() =>
                                        handleDownload(
                                            value.path,
                                            `${value.title}.pdf`
                                        )
                                    }
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedPdf && isMounted && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
                    <button
                        onClick={handleClosePdf}
                        className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <div className="relative w-full max-w-7xl h-[100vh] flex flex-col items-center justify-center">
                        <div className="flex-1 flex items-center justify-center w-full">
                            <Document
                                file={selectedPdf}
                                onLoadSuccess={onDocumentLoadSuccess}
                                loading={
                                    <div className="flex items-center justify-center h-[90vh] w-full">
                                        <p className="text-white">
                                            Loading PDF...
                                        </p>
                                    </div>
                                }
                                error={
                                    <div className="flex items-center justify-center h-[90vh] w-full">
                                        <p className="text-red-500">
                                            Failed to load PDF
                                        </p>
                                    </div>
                                }
                            >
                                {numPages > 0 && (
                                    <HTMLFlipBook
                                        width={getPageWidth()}
                                        height={getPageHeight()}
                                        size="fixed"
                                        minWidth={300}
                                        maxWidth={1000}
                                        minHeight={400}
                                        maxHeight={1533}
                                        maxShadowOpacity={0.5}
                                        showCover={isMobile ? false : true}
                                        mobileScrollSupport={true}
                                        onFlip={onFlip}
                                        ref={flipBookRef}
                                        className="flipbook-container"
                                        style={{}}
                                        startPage={0}
                                        drawShadow={true}
                                        flippingTime={1000}
                                        usePortrait={isMobile}
                                        startZIndex={0}
                                        autoSize={false}
                                        clickEventForward={true}
                                        useMouseEvents={true}
                                        swipeDistance={30}
                                        showPageCorners={true}
                                        disableFlipByClick={false}
                                    >
                                        {Array.from(
                                            { length: numPages },
                                            (_, index) => (
                                                <div
                                                    key={index}
                                                    className="page-wrapper bg-white"
                                                >
                                                    <Page
                                                        pageNumber={index + 1}
                                                        renderTextLayer={false}
                                                        renderAnnotationLayer={
                                                            false
                                                        }
                                                        width={getPageWidth()}
                                                    />
                                                </div>
                                            )
                                        )}
                                    </HTMLFlipBook>
                                )}
                            </Document>
                        </div>
                        <div className="w-full max-w-3xl px-8 mt-6">
                            <div className="bg-black/70 rounded-full p-4 backdrop-blur-sm">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1 flex items-center gap-3">
                                        <input
                                            type="range"
                                            min="0"
                                            max={numPages - 1}
                                            value={currentPage}
                                            onChange={(e) =>
                                                handleSliderChange(
                                                    parseInt(e.target.value)
                                                )
                                            }
                                            className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                                        />
                                        {/* <span className="text-white text-sm whitespace-nowrap min-w-[100px] text-center">
                                            {currentPage === 0
                                                ? "Cover"
                                                : currentPage === numPages - 1
                                                ? `Page ${currentPage + 1}`
                                                : `Pages ${currentPage + 1}-${
                                                      currentPage + 2
                                                  }`}{" "}
                                            / {numPages}
                                        </span> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
                .flipbook-container {
                    margin: 0 auto;
                }

                .page-wrapper {
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }

                .stf__parent {
                    perspective: 2000px !important;
                }

                .stf__block {
                    box-shadow: 0 0 20px rgba(0, 0, 0, 0.3) !important;
                }

                .slider::-webkit-slider-thumb {
                    appearance: none;
                    width: 20px;
                    height: 20px;
                    background: white;
                    cursor: pointer;
                    border-radius: 50%;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
                }

                .slider::-moz-range-thumb {
                    width: 20px;
                    height: 20px;
                    background: white;
                    cursor: pointer;
                    border-radius: 50%;
                    border: none;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
                }

                .slider::-webkit-slider-thumb:hover {
                    background: #df0c13;
                }

                .slider::-moz-range-thumb:hover {
                    background: #df0c13;
                }
            `}</style>
        </div>
    );
}
