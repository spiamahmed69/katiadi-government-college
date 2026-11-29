import type { Metadata } from "next";
import InnerHero, { JsonLd, breadcrumbJsonLd } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "যোগাযোগ | কটিয়াদী সরকারি কলেজ",
  description: "কটিয়াদী সরকারি কলেজের সঙ্গে যোগাযোগ করুন — ঠিকানা, ফোন, ইমেইল ও মানচিত্র।",
  alternates: { canonical: "https://katiadi-government-college.vercel.app/contact" },
  openGraph: {
    title: "যোগাযোগ | কটিয়াদী সরকারি কলেজ",
    description: "ঠিকানা, ফোন, ইমেইল ও মানচিত্র।",
    url: "https://katiadi-government-college.vercel.app/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <InnerHero
        eyebrow="Contact"
        title="যোগাযোগ করুন"
        subtitle="যেকোনো তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন অথবা নিচের ফরমে বার্তা পাঠান।"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0] sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0f2a5a]">Contact Info</h2>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed">
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f59e0b]/15 text-[#b45309]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                  </span>
                  <span><strong className="text-[#0f2a5a]">ঠিকানা</strong><br />{SITE.address}</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f59e0b]/15 text-[#b45309]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
                  </span>
                  <span><strong className="text-[#0f2a5a]">ফোন</strong><br /><a href={`tel:+880${SITE.phone}`} className="font-bold text-[#1d4ed8]">{SITE.phone}</a><br /><span className="text-xs text-[#64748b]">তালিকাভুক্ত যোগাযোগ নম্বর (BANBEIS)</span></span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f59e0b]/15 text-[#b45309]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                  </span>
                  <span><strong className="text-[#0f2a5a]">ইমেইল</strong><br /><a href={`mailto:${SITE.email}`} className="break-all font-bold text-[#1d4ed8]">{SITE.email}</a><br /><span className="text-xs text-[#64748b]">NU অফিসিয়াল: {SITE.emailNu}</span></span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f59e0b]/15 text-[#b45309]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.6l3.5 2-3.5 2V13h-5v-2h5V8.6z" /></svg>
                  </span>
                  <span><strong className="text-[#0f2a5a]">EIIN / NU Code</strong><br />{SITE.eiinEn} / {SITE.nuCode}</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-md ring-1 ring-[#e2e8f0]">
              <h2 className="text-xl font-extrabold text-[#0f2a5a]">Department Contacts</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                বিভাগভিত্তিক যোগাযোগের তথ্য শীঘ্রই যুক্ত হচ্ছে। আপাতত যেকোনো বিভাগের তথ্যের জন্য কলেজ অফিসে যোগাযোগ করুন।
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl shadow-md ring-1 ring-[#e2e8f0]">
              <iframe
                title="কটিয়াদী সরকারি কলেজের মানচিত্র"
                src={`https://www.google.com/maps?q=${SITE.lat},${SITE.lng}&output=embed`}
                className="h-80 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <ContactForm />
            <p className="mt-4 text-center text-xs leading-relaxed text-[#64748b]">
              অনলাইন বার্তা ব্যবস্থা শীঘ্রই চালু হচ্ছে। জরুরি প্রয়োজনে সরাসরি কলেজ অফিসে যোগাযোগ করুন।
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
