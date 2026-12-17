import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Locale } from "@/i18n/locales";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const assets = Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/Onest-400.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/Onest-600.ttf")),
  readFile(join(process.cwd(), "public/img/logo/logo.png")),
]);

const sub: Record<Locale, string> = {
  ru: "Ташкент · Чирчик · круглосуточно, без выходных",
  uz: "Toshkent · Chirchiq · kecha-kunduz, dam olish kunlarisiz",
};

/** 1200×630 PNG: logo + page title + the red 24/7 mark, day/night split. */
export async function renderOg(locale: Locale, title: string) {
  const [regular, semibold, logo] = await assets;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const fontSize = title.length > 60 ? 54 : title.length > 40 ? 62 : 72;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Onest", background: "#ffffff" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 64px 56px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={68} alt="" />
          <div style={{ display: "flex", fontSize, fontWeight: 600, lineHeight: 1.08, color: "#0b1f33", letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#4b5d70" }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 14, background: "#0e7a43" }} />
            {sub[locale]}
          </div>
        </div>
        <div
          style={{
            width: 300,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, #1d3f73 0%, #0b1f3a 70%)",
            color: "#ffffff",
          }}
        >
          <div style={{ display: "flex", fontSize: 92, fontWeight: 600, color: "#7cc4ec" }}>☾</div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              padding: "12px 28px",
              borderRadius: 999,
              background: "#e21e25",
              fontSize: 56,
              fontWeight: 600,
            }}
          >
            24/7
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Onest", data: regular, weight: 400, style: "normal" },
        { name: "Onest", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
