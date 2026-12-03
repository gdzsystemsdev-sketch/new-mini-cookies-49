import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type FAQ = {
  q: string;
  a: ReactNode;
};

type Category = {
  name: string;
  faqs: FAQ[];
};

const categories: Category[] = [
  {
    name: 'Privacy & Safety',
    faqs: [
      {
        q: 'What about my privacy - will my family or any of my relatives find out?',
        a: 'Your privacy is our top priority. We will set up a stage name and stage location. On the platforms, you can block any country, city, or region you don\u2019t want to be shown to. The platforms we\u2019re working on are completely separate from mainstream social media and not well known among the general population. DMCA monitoring included.',
      },
      {
        q: 'Can I block my country?',
        a: 'Yes, you can block as many countries as you like. All platforms have geo-blocking systems. We can help you block any country, city, or region, so your profile will not be shown where you don\u2019t want.',
      },
      {
        q: 'How do you handle my personal data?',
        a: (
          <>
            We only collect what\u2019s required for verification and setting up your profiles. All data and content that you provide are stored securely with encryption. We do not sell, rent, or trade data or content with third parties. You can request to delete your data and content at any time. For more information regarding data and privacy,{' '}
            <a href="/privacy" style={{ color: 'rgb(255, 20, 147)', textDecoration: 'underline' }}>click here</a>.
          </>
        ),
      },
      {
        q: 'What if I decide to quit - Is there a contract or lock-in period?',
        a: (
          <>
            <div>
              You are <span style={{ color: '#ffffff' }}><span style={{ fontWeight: 700 }}>FREE</span></span> to leave anytime. <span style={{ fontWeight: 700 }}><span style={{ color: '#ffffff' }}>No lock-in contracts</span></span>. <span style={{ fontWeight: 700 }}><span style={{ color: '#ffffff' }}>No exit fees</span></span>. We simply appreciate prior notice if you decide to step away, and we will delete all your personal data and profiles immediately. We believe real results are the only reason a partnership should continue.
            </div>
            <div><br /></div>
            <div style={{ fontSize: '1rem' }}>
              That said, we are highly selective with who we partner with (<span style={{ fontWeight: 700 }}><span style={{ color: '#ffffff' }}>accepting fewer than 3% of applicants</span></span>). We do not accept people who are just &quot;testing the waters&quot; or treating this as a backup option. Starting part-time alongside other commitments is completely fine—as long as you are dedicated, consistent, and ready to put in the work.&nbsp;
            </div>
          </>
        ),
      },
      {
        q: 'Do I need to perform things like everybody else?',
        a: 'Absolutely not. There is a huge misconception about this. You will never be asked to perform something you don\u2019t want to, and we strongly suggest never agreeing to do or perform something you don\u2019t enjoy.',
      },
      {
        q: 'How do I know this is not a scam?',
        a: 'Our success is entirely tied to yours. We simply take % of your earnings, which means if you don\u2019t earn, we don\u2019t earn. Single, one-time payments don\u2019t interest us - we focus on building strong, long-term partnerships that generate high income for both of us, consistently. We highly prefer to get paid consistently rather than once. We\u2019re in this with you for the long run.',
      },
    ],
  },
  {
    name: 'Earnings',
    faqs: [
      {
        q: 'How quickly can I start earning?',
        a: 'The verification and setup process usually takes 24h. Once you go live, you will have daily support and guidance from your team to hit the ground running. Most creators start earning from the first day; some even within the first hour.',
      },
      {
        q: 'How much can I realistically earn?',
        a: <>The earning potential relies on two things: time spent online and the backend strength behind your account - which is exactly what we provide for you. This is not a &ldquo;get rich quick scheme&rdquo;. The more you put in, the more you get out. Creators doing this full-time <br />(30-40+ hours/week) typically earn $16,000+/month.</>,
      },
      {
        q: 'How many income streams models have?',
        a: (
          <>
            Total of 11 income streams. 5 streaming platforms, 5 messaging apps, and a subscription page. You will start with one platform in the beginning, in the first few days. Once you get more experience and become more confident, we will start adding up one new platform at a time. You can multi-stream on 5 streams at the same time, and also 5 additional off-platform income sources by forwarding your most loyal audience to apps such as WhatsApp, Telegram, Snapchat, Signal, Viber, or any other app you or your fans prefer. All accounts on each platform are provided by us. Each account is completely configured with a dedicated USA SIM card.&nbsp;
            <span style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
              Apart from the platforms, if you decide, you can also start your subscription page like most of the creators and grow your audience quickly and safely without risking bans on social media, completely anonymously by leveraging your existing fans from the streams, which means no marketing or social media exposure is needed in order to be successful in that career as well.&nbsp;
            </span>
          </>
        ),
      },
      {
        q: 'Off-platform earnings?',
        a: 'The platforms that you will be streaming on allow you to sell a phone number. We will provide you with a real USA e-SIM number that will be used specifically for creating accounts on apps such as WhatsApp, Telegram, Snapchat, Signal, Viber or any other app that you or your fans prefer. Your loyal fans are willing to pay in order to get access to your communities on the messaging apps, as it gains trust and builds a real connection. You will get a daily report on the chats with each fan. The chatting on all apps is handled by us, so you will earn while you\u2019re offline, enjoying your life, or while you sleep.',
      },
      {
        q: 'How does your agency earn?',
        a: 'The split % is equal, 50/50, on all streaming platforms and the subscription page. Off-platform earnings from the messaging apps is 75% for the agency and 25% for the creators. All earnings that are predicted & mentioned on our website are only from the streaming platforms after the split and are completely yours. A more detailed estimate of total earnings from all 11 income streams combined will be provided on the discovery call.',
      },
      {
        q: 'Can I start working part-time?',
        a: 'Absolutely. Many creators begin part-time alongside work or university, before transitioning into full-time career building. We will help you achieve your goals, as long as you are dedicated and willing to put in the effort.',
      },
      {
        q: 'When do I get paid?',
        a: 'Payments are made weekly. You track all incoming earnings on your account dashboard. For off-platform earnings such as WhatsApp, Telegram, Snapchat, Signal, Viber, or any other app, you get daily sales updates in real time, and transactions are made the same day.'
      },
    ],
  },
  {
    name: 'Requirements & Setup',
    faqs: [
      {
        q: 'Do I need experience?',
        a: 'Absolutely not. In fact, many of our top-performing models started with zero experience. What truly drives your success is your vibe, energy, and consistency. You will have daily coaching and live support at all times - so you don\u2019t have to figure anything out alone.',
      },
      {
        q: 'What ID do I need to get started?',
        a: 'Valid Government-issued ID, Driving licence or Passport.',
      },
      {
        q: 'What equipment do I need to get started?',
        a: 'All you need to get started is an iPhone, Android smartphone, or tablet. Once you gain experience and scale to multi-streaming on multiple platforms, you can upgrade your setup to a laptop or PC with a professional camera. A stable internet connection is required.',
      },
      {
        q: 'Can I work from home or while travelling?',
        a: 'Absolutely, it\u2019s completely remote and gives you location freedom. However if you are just starting out, first few months we require working from home until you build your confidence, after that you can work while travelling, in a hotel, or on the beach in an exotic location. You control your own working hours and working environment.',
      },
      {
        q: 'Does it cost to join?',
        a: <>No upfront cost, No hidden fees. It&apos;s completely <span style={{ fontWeight: 700 }}><span style={{ color: 'rgb(255, 255, 255)' }}>FREE TO START</span></span>. We only take % from your earnings, so we have a direct interest in your success - because the more you earn, we do as well.</>,
      },
      {
        q: 'Why work with an Agency?',
        a: 'Navigating this industry alone can feel overwhelming. That\u2019s why we built an all-in-one management agency to give creators what every other agency couldn\u2019t, or what creators couldn\u2019t do themselves. We provide everything our creators need to transform ambition into success — each creator has the same full management service, and it\u2019s all included without extra costs. A dedicated team that works only for them, personalized 1-on-1 coaching, complete technical & live support, full privacy protection, multi-streaming across 5 platforms, a 5-platform off-platform earnings engine setup, full subscription page management, and a strategy designed around their current situation, goals, and boundaries.',
      },
      {
        q: 'What do I actually do during the live stream?',
        a: 'Think of it like a live TikTok or YouTube stream, where people can join and have fun. You maintain total creative freedom over your broadcasts. We help you build a custom show strategy that matches what you genuinely enjoy - whether that\u2019s dancing, chatting for hours, or sharing your daily routine. You set the boundaries; we optimize the stream.',
      },
    ],
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQ; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white/[0.02] transition-colors duration-300 ${
        isOpen ? 'border-[#ff1493]/50' : 'border-white/10 hover:border-[#ff1493]/50'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
      >
        <span className="text-base font-bold italic text-white sm:text-lg">{faq.q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#ff1493] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={2}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="border-t border-white/10 px-5 pb-6 pt-5 text-sm leading-7 text-white/60 sm:px-6 sm:text-base">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Section9() {
  const [openCategory, setOpenCategory] = useState(0);
  const [openFAQ, setOpenFAQ] = useState<string | null>('0-0');

  return (
    <section id="faqs" className="py-10 sm:py-32 px-6 bg-jet-black border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-sm tracking-[0.3em] uppercase text-white/40 font-medium">09</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <h2
          className="font-extrabold tracking-tight leading-[1.1] mb-16 text-center"
          style={{ fontSize: 'clamp(2rem, 5vw, 38px)', fontStyle: 'italic' }}
        >
          <span style={{ fontSize: '60px' }}>Your Questions</span><br /><span style={{ color: '#ff1493', fontSize: '72px' }}>Answered</span>
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setOpenCategory(i)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-all duration-300 ${
                openCategory === i
                  ? 'bg-white text-black border-white'
                  : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="mb-16 space-y-4">
          {categories[openCategory].faqs.map((faq, i) => {
            const key = `${openCategory}-${i}`;
            return (
              <FAQItem
                key={key}
                faq={faq}
                isOpen={openFAQ === key}
                onToggle={() => setOpenFAQ(openFAQ === key ? null : key)}
              />
            );
          })}
        </div>

        {/* Contact box */}
        <div className="border border-white/10 rounded-2xl p-10 sm:p-14 text-center bg-white/[0.01]">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            Have more questions?
          </h3>
          <p className="text-white/50 font-light mb-8 max-w-md mx-auto">
            Please reach out to us via WhatsApp. We are available 7 days a week.
          </p>
          <a href="https://wa.me/message/CCNVZVWNKGFPA1" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 text-xs sm:text-sm font-semibold tracking-wide uppercase whitespace-nowrap transition-all duration-300 rounded-full bg-[#25d366] text-black hover:bg-[#25d366]/90 hover:scale-[1.02] active:scale-[0.98]">
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
