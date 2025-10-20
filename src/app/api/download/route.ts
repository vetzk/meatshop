import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { existsSync } from "fs";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const fileName = searchParams.get("file");
        const displayName = searchParams.get("name");

        if (!fileName) {
            return NextResponse.json(
                { error: "File parameter is required" },
                { status: 400 }
            );
        }

        const filePath = path.join(process.cwd(), "public", fileName);

        if (!existsSync(filePath)) {
            return NextResponse.json(
                { error: "File not found" },
                { status: 404 }
            );
        }

        const fs = await import("fs/promises");
        const fileBuffer = await fs.readFile(filePath);
        const uint8Array = new Uint8Array(fileBuffer);

        const response = new NextResponse(uint8Array, {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="${
                    displayName || "download.pdf"
                }"`,
                "Content-Length": fileBuffer.length.toString(),
            },
        });

        return response;
    } catch (error) {
        console.error("Download error:", error);
        return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
}
