"use client";

import { usePathname } from "next/navigation";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Fragment } from "react";

const formatPathSegment = (segment: string) => {
    if (segment.includes("about-us")) {
        return segment
            .split(/[-_]/)
            .map((word, index, arr) => {
                if (arr.length > 1 && arr[index - 1] === "about") {
                    return "About Us";
                }
                return word.charAt(0).toUpperCase() + word.slice(1);
            })
            .slice(1)
            .join(" ");
    }

    segment = segment.replace(/^\d+-/, "");
    segment = decodeURIComponent(segment);
    return segment
        .split(/[-_]/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

export function DynamicBreadcrumb() {
    const pathname = usePathname();

    const segments = pathname.split("/").filter((segment) => segment !== "");

    return (
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink
                        href="/"
                        className="text-urbanist text-[#161616]"
                    >
                        Toros Home
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {segments.map((segment, index) => {
                    const isLast = index === segments.length - 1;
                    const isFirstIndex = index === 0;
                    const href = `/${segments.slice(0, index + 1).join("/")}`;

                    const formattedSegment = formatPathSegment(segment);

                    return (
                        <Fragment key={href}>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage className="text-urbanist font-bold text-[#161616]">
                                        {formattedSegment}
                                    </BreadcrumbPage>
                                ) : isFirstIndex ? (
                                    <BreadcrumbPage className="text-urbanist text-[#161616]">
                                        {formattedSegment}
                                    </BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink
                                        className="text-urbanist text-[#161616]"
                                        href={href}
                                    >
                                        {formattedSegment}
                                    </BreadcrumbLink>
                                )}
                            </BreadcrumbItem>
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
