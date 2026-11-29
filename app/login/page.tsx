import type { Metadata } from "next";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "লগইন | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের লগইন — Admin, Teacher, Student ও Parent রোলের জন্য।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/login" },
  openGraph: {
    title: "লগইন | কটিয়াদী সরকারি কলেজ",
    description: "Admin, Teacher, Student ও Parent রোলের জন্য লগইন।",
    url: "https://katiadi-government-college.vercel.app/login",
  },
};

export default function LoginPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Login", path: "/login" }])} />
      <InnerHero
        eyebrow="Login"
        title="লগইন করুন"
        subtitle="শিক্ষক, শিক্ষার্থী, অভিভাবক ও প্রশাসনের জন্য নির্ধারিত লগইন।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Login" }]}
      />
      <div className="mx-auto max-w-[580px] px-4 py-12 sm:px-6">
        <LoginForm />
      </div>
    </>
  );
}
