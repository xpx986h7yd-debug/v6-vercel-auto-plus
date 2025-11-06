import "./globals.css";
export const metadata = { title: "Night Vision", description: "Distributeur de lunettes" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fr"><body className="bg-black text-white">{children}</body></html>);
}
