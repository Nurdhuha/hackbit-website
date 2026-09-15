import Link from "next/link";
import { cookies } from "next/headers";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default async function NotFound() {
    const cookieStore = await cookies();
    const isEnglish = cookieStore.get("NEXT_LOCALE")?.value === "en";

    return (
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
            <Container>
                <div className="text-center space-y-6">
                    <h1 className="text-8xl font-bold text-brand-green text-glow">404</h1>
                    <h2 className="text-2xl font-semibold">
                        {isEnglish ? "Page Not Found" : "Halaman Tidak Ditemukan"}
                    </h2>
                    <p className="text-neutral-400 max-w-md mx-auto">
                        {isEnglish
                            ? "Sorry, the page you are looking for does not exist or has been moved."
                            : "Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan."}
                    </p>
                    <Link href={isEnglish ? "/en" : "/"}>
                        <Button variant="primary" className="!bg-brand-green !text-black font-bold">
                            {isEnglish ? "Back to Home" : "Kembali ke Beranda"}
                        </Button>
                    </Link>
                </div>
            </Container>
        </main>
    );
}
