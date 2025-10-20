import Image from "next/image";
import React from "react";

export default function AboutUsContent() {
    return (
        <div className="w-full flex flex-col gap-10 sm:gap-12 md:gap-16 lg:gap-20 py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-[120px] bg-white">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 md:gap-12 lg:gap-[120px]">
                <div className="w-full lg:w-2/3 flex flex-col gap-2.5 py-4 sm:py-6 md:py-8 lg:py-10">
                    <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                        Tentang Kami
                    </p>
                    <p className="text-poppins text-black text-sm sm:text-base leading-relaxed">
                        Didirikan tahun 2021 untuk menyediakan produk halal dan
                        sehat. Sejak 2022, beroperasi di fasilitas seluas 2.390
                        m² (luar) dan 2.120 m² (dalam) di Magelang, dengan nama
                        Toros Farm Indonesia. Juga memiliki Mİtra terintegrasi
                        di kabupaten Bantul Yogyakarta dengan lahan 2.500 m²
                        untuk suplai karkas daging merah. Melayani konsumen di
                        seluruh İndonesia yang mengutamakan produk halal dan
                        sehat. <br /> <br /> Menggunakan metode tanpa
                        elektro-shock sesuai standar Islami, khususnya metode
                        &quot;dry plucking&quot; (pencabutan bulu kering) tanpa
                        merebus atau uap panas; pelopor dalam sektor ini.
                        Berkomitmen terhadap penyediaan lapangan kerja lokal
                        serta kontribusi terhadap pengembangan pertanian daerah.
                    </p>
                </div>
                <div className="w-full lg:w-1/3 h-64 sm:h-80 md:h-96 lg:h-[500px] relative">
                    <Image
                        src={"/assets/cow-grazing.jpg"}
                        alt="cows"
                        fill
                        unoptimized
                        className="lg:object-cover object-contain"
                    />
                </div>
            </div>
            <div className="flex flex-col gap-6 sm:gap-8">
                <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12 lg:gap-20 pb-2.5">
                    <div className="w-full md:w-1/2 flex flex-col gap-2.5">
                        <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                            Visi
                        </p>
                        <p className="text-poppins text-black text-sm sm:text-base leading-relaxed">
                            Menjadi produsen makanan panutan (referensi) yang
                            mengutamakan Kesehatan manusia, konsisten
                            menyediakan produk halal-lezat, aman secara global,
                            dan terpantau dari produksi hingga konsumen.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col gap-2.5">
                        <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                            Misi
                        </p>
                        <p className="text-poppins text-black text-sm sm:text-base leading-relaxed">
                            Menjamin akses aman dan mudah ke produk halal,
                            sehat, dan lezat; berperan sebagai perusahaan
                            manufaktur yang efisien dengan teknologi canggih
                            dari produksi hingga distribusi.
                        </p>
                    </div>
                </div>
                <div className="relative aspect-[21/9] sm:aspect-[21/8] md:aspect-[21/7] lg:aspect-[21/6]">
                    <Image
                        src={"/assets/feast.jpg"}
                        alt="feast"
                        fill
                        unoptimized
                        className="object-cover"
                    />
                </div>
            </div>

            <div className="flex flex-col gap-2.5">
                <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                    Mengapa Kami?
                </p>
                <p className="text-poppins text-black text-sm sm:text-base leading-relaxed">
                    Memproduksi dengan kualitas total, tanpa mengorbankan
                    standar halal, menjaga kesehatan, kebersihan, dan memakai
                    teknologi modern. Mengutamakan bahan dan tenaga kerja lokal
                    serta dedikasi tim profesional untuk kualitas terbaik.
                </p>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 md:gap-12 lg:gap-[120px]">
                <div className="w-full lg:w-1/3 h-64 sm:h-80 md:h-96 lg:h-[500px] relative lg:order-1">
                    <Image
                        src={"/assets/hijab.jpg"}
                        alt="halal policy"
                        fill
                        unoptimized
                        className="lg:object-cover object-contain"
                    />
                    <div className="absolute top-0 right-20 lg:w-fit lg:h-fit w-10 h-10 md:right-50 lg:top-10 lg:-right-10">
                        <Image
                            src="/icons/halal-mui.svg"
                            alt="logo halal"
                            width={75}
                            height={75}
                        />
                    </div>
                </div>
                <div className="w-full lg:w-2/3 flex flex-col gap-2.5 text-poppins text-black py-4 sm:py-6 md:py-8 lg:py-10 order-1 lg:order-2">
                    <div className="flex flex-col gap-5">
                        <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                            Halal, Alami, Lezat
                        </p>

                        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base leading-relaxed">
                            <li>
                                Menonjolkan komitmen terhadap produk halal,
                                alami, dan lezat.
                            </li>
                            <li>
                                Pakan 100% nabati: tanpa tepung darah atau
                                tulang.
                            </li>
                            <li>Ayam bergizi: rasa seperti ayam kampung.</li>
                            <li>
                                Tanpa Elektro-Shock: alasan kesehatan dan
                                kehalalan.
                            </li>
                            <li>
                                Pemotongan Halal: oleh ahli dengan basmalah.
                            </li>
                            <li>
                                Metode Pencabutan Kering: tanpa uap atau air
                                panas, menjaga kemurnian dan keamanan; hasilnya
                                alami, harum, dan enak.
                            </li>
                        </ul>
                        <div className="flex flex-col gap-2.5">
                            <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                                Mengapa Daging Sapi Lokal
                            </p>
                            <ul className="text-poppins list-disc pl-6 space-y-2 text-sm sm:text-base leading-relaxed">
                                <li>
                                    Rasa bukan rahasia—gunakan ternak lokal dari
                                    Magelang dan lumajang, dipilih oleh vet
                                    berpengalaman.
                                </li>
                                <li>Tanpa impor karkas atau hewan hidup.</li>
                                <li>
                                    Ternak sehat dan diberi pakan 100% nabati.
                                </li>
                                <li>
                                    Produk dari hewan di bawah dua tahun, lokal,
                                    bergizi, serta diawasi oleh dokter hewan.
                                </li>
                                <li>
                                    Hindari impor hewan, pakan non-nabati, dan
                                    hewan tanpa pemeriksaan kesehatan.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-2.5">
                <p className="text-fraunces text-[#DF0C13] text-xl sm:text-2xl">
                    Dari Peternakan ke Meja: Daging Sapi
                </p>
                <ul className="text-poppins list-disc pl-6 space-y-2 text-sm sm:text-base leading-relaxed">
                    <li>
                        Seleksi hewan lokal (≤ 2 tahun), sehat, dan diberi pakan
                        nabati oleh vet dan tukang daging ahli.
                    </li>
                    <li>Disembelih sesuai syariah dengan basmalah.</li>
                    <li>
                        Transportasi karkas ke pabrik dengan armada pendingin.
                    </li>
                    <li>
                        Pemeriksaan oleh tim quality control (insinyur pangan +
                        vet), kemudian dipotong dan dipaket; dijaga rantai
                        dingin hingga penjualan.
                    </li>
                    <li>
                        Produk diproses 100% tanpa bahan kimia, dalam kondisi
                        higienis.
                    </li>
                    <li>
                        Produk dikemas dan didistribusikan ke titik penjualan.
                    </li>
                </ul>
            </div>
        </div>
    );
}
