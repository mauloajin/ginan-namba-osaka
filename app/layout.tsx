import "./google-name.css";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://ginan-namba-osaka.vercel.app";
const title = "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波｜大阪・難波千日前";
const description = "大阪・難波千日前の串かつ・釜めし専門店「ぎん庵 難波」。吉野本葛を合わせた特製出汁で味わう串かつ、炊きたて釜めし、営業時間、住所、予約、アクセスをご案内します。";

const originalMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "ぎん庵 難波",
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
  verification: { google: "ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波", openGraph:{...originalMetadata.openGraph,title:"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"},twitter:{...originalMetadata.twitter,title:"お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波"}};
