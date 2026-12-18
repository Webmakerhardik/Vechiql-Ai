import Header from "@/components/header";

export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 pb-16">{children}</main>
    </>
  );
}
