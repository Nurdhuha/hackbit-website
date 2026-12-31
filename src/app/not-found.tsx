import { cookies } from "next/headers";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default async function NotFound() {
    const cookieStore = await cookies();
    const isEnglish = cookieStore.get("NEXT_LOCALE")?.value === "en";

    return (
        <main className="relative min-h-screen bg-luxury-pattern text-[#f4f4f5] flex items-center justify-center">
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 luxury-grain" />
            <Container className="relative z-10">
                <div className="text-center space-y-6">
                    <h1 className="font-display text-8xl font-semibold tracking-[-0.04em] text-brand-green">404</h1>
                    <h2 className="font-display text-2xl font-semibold text-[#f4f4f5]">
                        {isEnglish ? "Page Not Found" : "Halaman Tidak Ditemukan"}
                    </h2>
                    <p className="text-[#b0b0ba] max-w-md mx-auto">
                        {isEnglish
                            ? "Sorry, the page you are looking for does not exist or has been moved."
                            : "Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan."}
                    </p>
                    <div className="pt-2">
                        <Button href={isEnglish ? "/en" : "/"} variant="primary" className="bg-brand-green! text-black! hover:bg-brand-green/90! font-bold border-none">
                            {isEnglish ? "Back to Home" : "Kembali ke Beranda"}
                        </Button>
                    </div>
                </div>
            </Container>
        </main>
    );
}
