import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export default async function Layout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <Navbar />
            <main>{children}</main>
            <Footer />
        </>
    );
}
