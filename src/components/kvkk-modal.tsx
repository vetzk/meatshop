import React from "react";

export default function KVKKModal({ closeModal }: { closeModal: () => void }) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 bg-opacity-50"
            onClick={closeModal}
        >
            <div
                className="bg-white rounded-[20px] shadow-xl max-w-4xl max-h-[90vh] w-full mx-4 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-end items-center lg:px-20 px-10 py-5 border-gray-200">
                    <button
                        onClick={closeModal}
                        className="text-red-500 hover:text-red-700 transition-colors duration-200"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18 6L6 18M6 6L18 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
                <div className="lg:px-20 px-10 pt-2.5 lg:pb-20 pb-10 overflow-y-auto max-h-[70vh]">
                    <div className="prose max-w-none">
                        <h3 className="font-bold mb-4 text-poppins text-black">
                            Kebijakan Perlindungan Data Pribadi (KVKK)
                        </h3>

                        <p className="text-black text-poppins text-xs">
                            Sebagai perusahaan yang mengedepankan kepatuhan
                            terhadap Undang-Undang Nomor 27 Tahun 2022 tentang
                            Perlindungan Data Pribadi (“UU PDP”), kami memahami
                            dan menghargai pentingnya menjaga keamanan dan
                            kerahasiaan data pribadi Anda. Dalam kapasitas kami
                            sebagai Pengendali Data, pengolahan data hanya akan
                            dilakukan secara terbatas dan sah, sebagaimana
                            dijelaskan dalam kebijakan ini, serta sesuai dengan
                            ketentuan perundang-undangan yang berlaku. <br />
                            <br />{" "}
                            <span className="font-bold">
                                1. Pengumpulan dan Jenis Data Pribadi
                            </span>{" "}
                            <br />
                            Perusahaan dapat memperoleh data pribadi Anda baik
                            secara langsung maupun tidak langsung melalui
                            berbagai saluran — termasuk namun tidak terbatas
                            pada formulir kontak, pendaftaran online, layanan
                            pelanggan, hingga saat Anda mengikuti pelatihan,
                            mengirimkan resume, atau berinteraksi di lingkungan
                            perusahaan. Data pribadi yang dimaksud mencakup data
                            umum seperti nama, alamat, nomor telepon, alamat
                            email, maupun data khusus seperti informasi
                            kesehatan, biometrik, atau data personal bersifat
                            sensitif, yang diproses secara terbatas sesuai
                            kebutuhan operasional dan peraturan hukum.
                            <br />
                            <br />
                            <span className="font-bold">
                                2. Tujuan Pemrosesan Data Pribadi
                            </span>{" "}
                            <br />
                            Data pribadi Anda dapat kami gunakan untuk keperluan
                            internal perusahaan termasuk pembuatan basis data,
                            pelaporan, verifikasi, analisis statistik, serta
                            dalam rangka komunikasi tentang produk, layanan,
                            rekrutmen, promosi, atau informasi penting lainnya
                            kepada Anda, baik melalui media digital maupun
                            cetak, selama masih dalam lingkup tujuan yang telah
                            Anda setujui.
                            <br />
                            <br />{" "}
                            <span className="font-bold">
                                3. Pengalihan dan Pengungkapan Data
                            </span>{" "}
                            <br /> Dalam rangka mendukung tujuan pemrosesan data
                            sesuai kebijakan ini dan peraturan yang berlaku,
                            kami dapat mengalihkan data pribadi Anda kepada
                            pihak ketiga seperti penyedia layanan, konsultan,
                            auditor, mitra bisnis hingga entitas di dalam dan
                            luar negeri. Pengalihan ini hanya dilakukan setelah
                            memastikan penerima telah memenuhi persyaratan
                            keamanan teknis dan administratif yang memadai.{" "}
                            <br />
                            <br />
                            <span className="font-bold">
                                4. Pengumpulan Data dan Dasar Hukum
                            </span>{" "}
                            <br /> Data pribadi dikumpulkan melalui berbagai
                            media—baik secara langsung saat Anda mengunjungi
                            atau mengakses layanan kami, maupun melalui
                            komunikasi elektronik seperti email, telepon, maupun
                            portal daring—dan disimpan dalam bentuk digital
                            maupun fisik. Semua pemrosesan dijalankan atas dasar
                            persetujuan Anda, pemenuhan kontrak, pemenuhan
                            kewajiban hukum, atau kepentingan sah perusahaan
                            yang tidak merugikan Anda sebagaimana diatur dalam
                            UU PDP.
                            <br />
                            <br />{" "}
                            <span className="font-bold">
                                5. Hak Hak Subjek Data
                            </span>{" "}
                            <br /> Anda memiliki hak untuk mengetahui apakah
                            data pribadi Anda diproses, mendapatkan akses
                            informasi terkait tujuan serta pihak penerima data,
                            meminta perbaikan, pembaruan, penghapusan atau
                            penghentian pemrosesan data jika tidak lagi sesuai
                            dengan tujuan awal, serta mengajukan keberatan
                            terhadap pemrosesan otomatis atau memperjuangkan
                            ganti rugi atas pelanggaran privasi, sesuai
                            ketentuan UU PDP.
                            <br />
                            <br />
                            <span className="font-bold">
                                6. Keamanan, Penyimpanan, dan Penghapusan Data
                            </span>{" "}
                            <br /> Kami menerapkan langkah teknis dan organisasi
                            yang memadai untuk melindungi kerahasiaan,
                            integritas, dan ketersediaan data pribadi Anda. Data
                            hanya disimpan selama masih relevan dengan tujuan
                            pengumpulannya ataupun bila diperlukan berdasarkan
                            ketentuan hukum, setelah itu akan dihapus atau
                            dianonimkan dengan prosedur aman.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
