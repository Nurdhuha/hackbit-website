import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Hackbit Studio - Jasa Otomasi Bisnis Kustom";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
    let logoSrc = "";
    try {
        const logoBuffer = await readFile(path.join(process.cwd(), "public", "logo.png"));
        logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;
    } catch {
        logoSrc = "";
    }

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#08090c",
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "72px 72px",
                    padding: "64px 72px",
                    color: "#f4f4f5",
                    border: "1px solid #202226",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                        {logoSrc ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={logoSrc}
                                alt="Hackbit Studio"
                                width={56}
                                height={56}
                                style={{
                                    borderRadius: "9999px",
                                    border: "1px solid rgba(255,255,255,0.16)",
                                }}
                            />
                        ) : (
                            <div
                                style={{
                                    width: "56px",
                                    height: "56px",
                                    borderRadius: "9999px",
                                    backgroundColor: "#76fd0f",
                                    color: "#08090c",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "28px",
                                    fontWeight: 700,
                                }}
                            >
                                H
                            </div>
                        )}
                        <div style={{ display: "flex", fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                            <span>Hackbit</span>
                            <span style={{ color: "#76fd0f", marginLeft: "8px" }}>Studio</span>
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            padding: "10px 20px",
                            borderRadius: "9999px",
                            backgroundColor: "#0f1012",
                            border: "1px solid #262930",
                            fontSize: "18px",
                            color: "#b0b0ba",
                        }}
                    >
                        <div
                            style={{
                                width: "10px",
                                height: "10px",
                                borderRadius: "9999px",
                                backgroundColor: "#76fd0f",
                            }}
                        />
                        <span>hackbitstudio.com</span>
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "960px" }}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            fontSize: "66px",
                            fontWeight: 700,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em",
                        }}
                    >
                        <span>Hentikan Kerja Manual Berulang.</span>
                        <span style={{ color: "#76fd0f" }}>Biarkan Sistem Bekerja 24/7.</span>
                    </div>
                    <div style={{ fontSize: "26px", color: "#b0b0ba", lineHeight: 1.45, maxWidth: "820px" }}>
                        Otomasi WhatsApp, Google Sheets, bukti transfer, dan dashboard operasional sesuai proses tim Anda.
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid #202226",
                        paddingTop: "26px",
                        fontSize: "20px",
                        color: "#a1a1aa",
                    }}
                >
                    <span>Mulai dari Rp 4,9 juta / proyek</span>
                    <span>Surabaya · Melayani seluruh Indonesia</span>
                </div>
            </div>
        ),
        { ...size }
    );
}
