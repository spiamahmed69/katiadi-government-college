# কটিয়াদী সরকারি কলেজ — Katiadi Government College

নতুন Next.js 16 + Tailwind v4 ওয়েবসাইট। রেফারেন্স সাইটের (Bright School & College) UI/UX অনুযায়ী বানানো — কনটেন্ট কটিয়াদী কলেজের নিজের, যাচাই করা তথ্য দিয়ে।

## চালানো

```bash
npm install
npm run build   # পাস করে — ৫০ রুট
npm run dev     # লোকাল
```

## ডেপ্লয় অবস্থা (২০২৬-১১-৩০)

- **অস্থায়ী লাইভ লিংক (যাচাই করা):** https://flying-citrine-z6pu2jl.tmp.now — `vercel deploy --temporary` দিয়ে বানানো। ~৫৮ মিনিট পর মেয়াদ শেষ হয়। লাইভ রাখতে claim করতে হবে (claim লিংকটি শুধু মালিকের জন্য, প্রকাশ্যে শেয়ার করবে না)।
- **আসল প্রজেক্ট `katiadi-government-college` এখনো Vercel-এ বানানো যায়নি**, কারণ:
  - Vercel MCP `create_project` → 403 team-scope (`spiamahmed69` স্কোপে অনুমতি নেই); `authorize_team_access` টুল এই MCP সার্ভারে নেই।
  - Vercel CLI-তে লগইন নেই (এই VM-এ কোনো credentials নেই)।
  - GitHub API দিয়ে রেপো বানানো/push করা যায় না (403)।
- **সঠিক ডেপ্লয়ের পথ (ব্রাউজার দিয়ে):** GitHub ওয়েবসাইটে `spiamahmed69/katiadi-government-college` রেপো বানিয়ে এই প্রজেক্টের ফাইল আপলোড করো, তারপর Vercel ড্যাশবোর্ডে GitHub থেকে Import করে প্রজেক্টের নাম `katiadi-government-college` রাখো।

## পেজ (৫০ রুট — একটাও বাদ নেই)

হোম, About, Principal Message, Mission & Vision, Governing Body, Academic Programs, Class Routine, Exam Routine, Syllabus, Results, Academic Calendar, Admission, Apply Online, All Clubs, Teachers & Staffs, Staff Portal, Library, Departments + ৫ ডিটেইল পেজ (BA/BSS/BBS/BSc + HSC), Gallery, Notice Board + ২ নোটিশের ডিটেইল পেজ, Downloads, Alumni, Blog + ৫ পোস্টের ডিটেইল পেজ, Login, Contact, Events + ৩ ইভেন্টের ডিটেইল পেজ। sitemap.xml (৪১ URL) + robots.txt সহ। প্রতিটা পেজের নিজের title/meta/canonical/OG/JSON-LD আছে।

## যাচাই করা তথ্য (সত্য হিসেবে লেখা)

EIIN ১১০৪৩৪, NU Code ৪৯০৫, স্থাপিত ১ জুলাই ১৯৬৮, প্রতিষ্ঠাতা মোজাফ্‌ফর উদ্দিন আহমদ, ৭.৭৮ একর, প্রায় ৩,০০০ শিক্ষার্থী, ভারপ্রাপ্ত অধ্যক্ষ মোঃ হারুন আর রশিদ, ডিগ্রি (পাস) ৪ কোর্স ৩৮০ আসন, নোটিশ নং ২৫২ ও ২৬০ (নভেম্বর ২০২৬), প্রাক্তন শিক্ষার্থী নূর মোহাম্মদ।

## Placeholder (আসল তথ্য পেলে বদলাতে হবে)

শিক্ষকদের পূর্ণ তালিকা, গভর্নিং বডির সদস্য, রুটিন/পরীক্ষার রুটিন/ক্যালেন্ডারের বিস্তারিত, ফলাফল ডাটাবেজ, লগইন ও অনলাইন আবেদন ব্যবস্থা (ফরম আছে, ব্যাকএন্ড নেই — স্পষ্ট লেখা আছে), ক্লাবের উপদেষ্টা/সদস্য, ডাউনলোড ফাইল, গ্যালারির আসল ক্যাম্পাস ছবি (আপাতত Unsplash প্রতীকী ছবি; শুধু কলেজের প্রতীক `public/emblem.jpg` আসল)।
