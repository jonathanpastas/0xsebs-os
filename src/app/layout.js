import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext"; // <-- Importación
export const metadata = {
  title: "0xSebs | Systems Engineer & Pentester",
  description: "Portafolio interactivo de Jonathan Sebastian Pastas - 0xSebsDev. Ingeniería de sistemas y ciberseguridad.",
 icons: {
    icon: [
      {
        url: "/favicon.png",
        href: "/favicon.png",
      },
    ],
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <LanguageProvider> {/* <-- Envolver aquí */}
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}