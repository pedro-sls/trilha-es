import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trilha ES",
  description: "Guia de estudos de Engenharia de Software do IFPB",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
