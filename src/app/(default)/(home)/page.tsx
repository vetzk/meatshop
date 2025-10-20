import Container from "@/components/container";
import React from "react";
import Hero from "./_components/hero";
import Products from "./_components/products";
import BestSelling from "./_components/best-selling";
import WhySection from "./_components/why-section";

export default function HomePage() {
    return (
        <Container>
            <div className="max-w-[1920px] w-full mx-auto flex flex-col">
                <Hero />
                <Products />
                <BestSelling />
                <WhySection />
            </div>
        </Container>
    );
}
