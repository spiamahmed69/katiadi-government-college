# কটিয়াদী সরকারি কলেজ — Katiadi Government College

Next.js 16 + Tailwind v4 ওয়েবসাইট। লাইভ: https://katiadi-government-college.vercel.app

## ডিজাইন (২০২৬-১২-২৪ রিডিজাইন)

SmartSchool "karmo" থিমের ধাঁচে নেভি (#12314E) + অ্যাম্বার (#F59E0B) UI/UX:
নেভি টপবার (EIIN পিল), হেডার ব্যান্ড, sticky বাংলা নেভিগেশন, হিরো, ডিগ্রি কোর্স কার্ড,
নোটিশ টিকার, স্ট্যাটস, নোটিশ বোর্ড + গুরুত্বপূর্ণ লিংক, ইতিহাস ও বার্তা, শিক্ষক,
ইভেন্ট + গ্যালারি, কুইক অ্যাক্সেস, মাইলফলক, শুদ্ধাচার লিংক, শিক্ষা বোর্ড ও হটলাইন,
ক্যালেন্ডার, ভর্তি CTA ও নেভি ফুটার। ফন্ট: Hind Siliguri + Poppins।
কনটেন্ট কলেজের নিজের যাচাই করা তথ্য; অযাচাইকৃত তথ্য placeholder হিসেবে লেবেল করা।

## SEO

প্রতিটা পেজে আলাদা title, meta description, canonical, OpenGraph (bn_BD), Twitter card
ও JSON-LD schema (lib/seo.ts)। sitemap.xml (৪০ URL), robots.txt, manifest, llms.txt।
/login ও /staff-portal noindex।

## চালানো

```bash
npm install
npm run build
npm run dev
```

## যাচাই করা তথ্য

EIIN ১১০৪৩৪, NU Code ৪৯০৫, স্থাপিত ১ জুলাই ১৯৬৮, প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ,
৭.৭৮ একর, প্রায় ৩,০০০ শিক্ষার্থী, ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদ,
ডিগ্রি (পাস) ৪ কোর্স ৩৮০ আসন, প্রাক্তন শিক্ষার্থী নূর মোহাম্মদ।
