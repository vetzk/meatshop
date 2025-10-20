import React from "react";

import { Metadata } from "next";
import ProductCatalogueContent from "./_components/product-catalogue-content";

export const metadata: Metadata = {
    title: "Toros Farm | Product Catalogue",
    description: "Browse our product catalogue",
};

export default function ProductCataloguePage() {
    return (
        <div className="max-w-[1920px] w-full mx-auto flex flex-col">
            <ProductCatalogueContent />
        </div>
    );
}
