import Link from "next/link";

/** Fallback for requests outside any locale (should not normally happen: the proxy adds the locale). */
export default function RootNotFound() {
  return (
    <html lang="ru">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 32 }}>
        <h1>Страница не найдена</h1>
        <p>
          <Link href="/">На главную</Link> · <a href="tel:+998712353804">+998 71 235-38-04</a>
        </p>
      </body>
    </html>
  );
}
