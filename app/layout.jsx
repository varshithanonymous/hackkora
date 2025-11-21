import "./globals.css";

export const metadata = { 
  title: "hackkora",
  description: "code,build,deploy"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}