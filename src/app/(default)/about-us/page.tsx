import Container from "@/components/container";
import React from "react";
import AboutUsHero from "./_components/about-us-hero";
import AboutUsContent from "./_components/about-us-content";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Toros Farm | About Us",
    description: "Discover the story behind our brand",
};
export default function AboutUsPage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <AboutUsHero />
                <AboutUsContent />
            </div>
        </Container>
    );
}
