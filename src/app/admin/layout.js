import AuthProvider from "@/components/AuthProvider";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
