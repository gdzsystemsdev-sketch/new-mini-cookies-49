import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CTAButton from './CTAButton';

type FAQ = { question: string; answer: string };
type Category = { name: string; faqs: FAQ[] };

const categories: Category[] = [
  {
    name: 'Privacy & Safety',
    faqs: [
      { question: 'What about my privacy - will my family or any of my relatives find out?', answer: 'Your privacy is our top priority. We will set up a fake name and a fake location. On the platforms, you can block any country, city, or region you don’t want to be shown to. The platforms we’re working on are completely separate from mainstream social media and not well known among the general population.' },
      { question: 'Can I block my country?', answer: 'Yes, you can block as many countries as you like. All platforms have geo-blocking systems. We can help you block any country, city, or region, so your profile will not be shown where you don’t want.' },
      { question: 'How do you handle my personal data?', answer: 'We only collect what’s required for verification and setting up your profiles. All data and content that you provide are stored securely with encryption. We do not sell, rent, or trade data or content with third parties. You can request to delete your data and content at any time.' },
      { question: 'What if I decide to quit - Is there a contract or lock-in period?', answer: 'You are FREE to leave anytime. No lock-in contracts. No exit fees. We simply appreciate prior notice if you decide to step away, and we will delete all your personal data and profiles immediately. We believe real results are the only reason a partnership should continue.' },
      { question: 'Do I need to perform things like everybody else?', answer: 'Absolutely not. There is a huge misconception about this. You will never be asked to perform something you don’t want to, and we strongly suggest never agreeing to do or perform something you don’t enjoy.' },
    ],
  },
  {
    name: 'Earnings & Payouts',
    faqs: [
      { question: 'How quickly can I start earning?', answer: 'The verification and setup process usually takes 24h. Once you go live, you will have daily support and guidance from your dedicated manager to hit the ground running. Most models start earning from the first day, some even within the first hour.' },
      { question: 'How much can I realistically earn?', answer: 'The earning potential relies on two things: time spent online and the backend strength behind your account - which is exactly what we provide for you. This is not a “get rich quick scheme”. The more you put in, the more you get out. Models doing this full-time (30–40+ hours/week) typically earn 20,000-25,000+/month. Once you submit your application, you will receive an invite for a live discovery call, and we can provide a more accurate number once we know your current situation.' },
      { question: 'How many income streams do creators have?', answer: 'Unlike any other agency relying only on your subscription page, we set up an earning engine with 11 platforms at the same time. You can begin with one platform, then add more as you gain experience. You can multi-stream on 5 streams at the same time, launch 5 off-platform messaging app income channels, and add a blue/subscription page. Total: 11 earning platforms — 5 streaming platforms, 5 off-platform messaging apps, and a blue/subscription page.' },
      { question: 'How do off-platform earnings work?', answer: 'The platforms that you will be streaming on allow you to sell access to messaging apps. We provide a real USA e-SIM number for accounts such as WhatsApp, Telegram, Snapchat, Signal, Viber or another app by preference. Your loyal fans are willing to pay for this because it gains trust and builds a real connection. Our team handles the chatting 24/7, so you can earn while offline, enjoying your life, or sleeping.' },
      { question: 'How does your agency earn?', answer: 'The split is equal 50/50 on streaming and subscriptions, and 25% creator / 75% agency on 24/7 managed off-platform channels. All earnings predicted and mentioned on our website are after the split and are completely yours.' },
      { question: 'When do I get paid?', answer: 'You are getting paid weekly. You are the owner of the accounts and you track all incoming earnings. For off-platform earnings, you get daily updates in real time, and transactions are made the same day.' },
      { question: 'Does it cost to join?', answer: 'No upfront cost. It’s completely free to join, without any hidden fees or charges. We simply take a share from the earnings, so we have a direct interest in your success.' },
      { question: 'How do I know this is not a scam?', answer: 'Our success is entirely tied to yours, which is why we are highly selective about who we partner with. We accept fewer than 3% of applications and take a share of your earnings, so if you don’t earn, we don’t earn. We focus on strong, long-term partnerships that generate high income consistently.' },
    ],
  },
  {
    name: 'Requirements & Setup',
    faqs: [
      { question: 'Who do you accept and what level of commitment is required?', answer: 'We are highly selective and accept fewer than 3% of applicants. The whole team, personalized setup and systems are done for each creator, so we can do that only for the right people. Starting part-time is fine—as long as you are dedicated, consistent, and ready to put in the work.' },
      { question: 'Do I need experience?', answer: 'Absolutely not. Many of our top-performing models started with zero experience. What truly drives your success is your vibe, energy, and consistency. You will have daily coaching and live support at all times.' },
      { question: 'Can I start working part-time?', answer: 'Absolutely. Many creators begin part-time alongside work or university. The minimum is at least 20 hours weekly, preferably at peak times, night shifts and weekends to maximize your earnings.' },
      { question: 'What ID document do I need to get started?', answer: 'Valid Government-issued ID, Driving licence or Passport.' },
      { question: 'What equipment do I need to get started?', answer: 'All you need is an iPhone, Android smartphone, or tablet. Once you scale to multi-streaming, you can upgrade to a laptop or PC with a professional camera. A stable internet connection and a private room without distractions are essential.' },
      { question: 'Can I work from home or while travelling?', answer: 'Absolutely, it’s completely remote and gives you location freedom. At the beginning you need to work from home or a private space. Once you are confident, you can work from anywhere, including a hotel or the beach. You control your working hours and environment.' },
      { question: 'Why work with an Agency?', answer: 'We provide complete setup: 1-on-1 training, anonymous stage alias creation, geo-blocking, DMCA leak protection, and low-latency multi-streaming across 5 platforms—with zero upfront costs and zero lock-in contracts. Dedicated live ghost-writers manage your room chat while 24/7 off-platform and subscription teams turn viewers into recurring subscribers and high-ticket sales.' },
      { question: 'What do I actually do during the live stream?', answer: 'Think of it like a live TikTok, Instagram, Clapper or YouTube stream. People can join, chat and send tips, with the option to unlock private shows paid per minute, plus tips. You maintain total creative freedom. You set the boundaries; we optimize the stream.' },
    ],
  },
  {
    name: 'Referrals & Payouts',
    faqs: [
      { question: 'How is my commission calculated and verified?', answer: 'You earn a share of your creator’s platform revenue every month she’s active. It is the same share for every referrer, with no tiers. Every monthly statement shows her revenue, the rate applied, and how your commission was calculated.' },
      { question: 'What are the payout options?', answer: 'We can send your earnings via Crypto, PayPal, wire, bank transfer, or online banking apps such as Revolut, Wise, and Skrill, plus a few others on request.' },
      { question: 'When do payouts happen?', answer: 'Monthly, on the 10th of each month, covering the previous month’s earnings. There is no cap and no expiration: as long as the creator you introduced is active, you keep earning your revenue share every month.' },
      { question: 'Is there a minimum payout threshold?', answer: 'No. Every dollar you earn gets paid every month. If you earn only one dollar, you receive your dollar. There is no minimum threshold.' },
      { question: 'What happens if my referral is offboarded?', answer: 'If your referral is offboarded, your commission on her ends there. Everything already paid to you stays paid, with no holds, ever. Your other referrals are unaffected.' },
      { question: 'Can I refer creators who are already with another agency?', answer: 'Yes. As long as they sign with Mini Cookies through a direct introduction you made, you get full credit. We handle the transition on our end so you only need to make the introduction.' },
      { question: 'How do I track my referrals and earnings?', answer: 'You’ll get a weekly summary with active referrals, monthly revenue per creator, commission earnings, and payout history. You can also request a live video call where we share the dashboards in real time.' },
      { question: 'Why would you pay referrers this much?', answer: 'Finding great talent is the hardest part of running an agency. Paying you a share of what she earns costs us less than acquiring her through cold outreach, and referred talent tends to stay longer and earn more. It is business math that works for both sides.' },
    ],
  },
];

const allFAQs = categories.flatMap((category) => category.faqs);

function FAQCard({ faq, open, onToggle, id }: { faq: FAQ; open: boolean; onToggle: () => void; id: string }) {
  return (
    <article className={`overflow-hidden rounded-2xl border bg-white/[0.02] transition-colors duration-300 ${open ? 'border-[#ff1493]/60' : 'border-white/10 hover:border-[#ff1493]/40'}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full min-w-0 items-center justify-between gap-5 p-5 text-left sm:p-6">
        <span className="min-w-0 break-words text-base font-bold italic leading-snug text-white sm:text-lg">{faq.question}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-[#ff1493] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth={2} />
      </button>
      <div id={id} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <p className="border-t border-white/10 px-5 pb-6 pt-5 text-sm leading-7 text-white/65 sm:px-6 sm:text-base">{faq.answer}</p>
        </div>
      </div>
    </article>
  );
}

export default function FAQs() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFAQ, setOpenFAQ] = useState('0-0');
  const visibleFAQs = activeTab === categories.length ? allFAQs : categories[activeTab].faqs;
  const selectTab = (index: number) => { setActiveTab(index); setOpenFAQ(`${index}-0`); };

  return (
    <div className="min-h-screen overflow-x-hidden bg-jet-black text-pure-white">
      <Navbar />
      <main className="px-6 pb-20 pt-10 sm:pb-32 sm:pt-16">
        <div className="mx-auto max-w-4xl">
          <header className="mb-14 text-center sm:mb-16">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#ff1493]">Mini Cookies · FAQ</p>
            <h1 className="mx-auto max-w-4xl font-extrabold italic leading-[1.05] tracking-tight text-white" style={{ fontSize: 'clamp(2.35rem, 7vw, 5.5rem)' }}>Answers To The Most Frequently <span className="text-[#ff1493]">Questions Asked</span></h1>
          </header>
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
            {[...categories.map((category) => category.name), 'All'].map((name, index) => (
              <button key={name} type="button" role="tab" aria-selected={activeTab === index} onClick={() => selectTab(index)} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeTab === index ? 'border-white bg-white text-black' : 'border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white'}`}>{name}</button>
            ))}
          </div>
          <div className="space-y-4">
            {visibleFAQs.map((faq, index) => { const key = `${activeTab}-${index}`; return <FAQCard key={`${faq.question}-${index}`} faq={faq} open={openFAQ === key} onToggle={() => setOpenFAQ(openFAQ === key ? '' : key)} id={`faq-answer-${activeTab}-${index}`} />; })}
          </div>
          <div className="mt-12 flex justify-center">
            <CTAButton label="Apply Now" href="/#application" color="pink" />
          </div>
          <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.01] p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold italic text-white sm:text-3xl">Still have questions?</h2>
            <p className="mx-auto mt-4 max-w-md leading-7 text-white/55">Reach out to us directly for a private conversation about your situation.</p>
            <a href="https://wa.me/message/CCNVZVWNKGFPA1" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#ff1493] px-6 py-4 text-xs font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:scale-[1.02] hover:bg-[#ff1493]/90">Message us on WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
