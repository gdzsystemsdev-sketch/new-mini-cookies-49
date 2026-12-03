import { useState, type FormEvent } from 'react';
import { Check, Loader as Loader2, Lock } from 'lucide-react';

type SocialPlatform = '__placeholder__' | 'Instagram' | 'TikTok' | 'X';

type OtherContactMethod =
  | '__placeholder__'
  | 'Telegram'
  | 'Snapchat'
  | 'SMS / iMessage'
  | 'Discord'
  | 'X (Twitter)'
  | 'TikTok';

type FormState = {
  full_name: string;
  age: string;
  email: string;
  social_platform: SocialPlatform;
  social_handle: string;
  country: string;
  primary_goal: string;
  worked_with_agency: string;
  earning_status: string;
  contact_method: 'WhatsApp';
  dial_code: string;
  contact_details: string;
  other_contact_method: OtherContactMethod;
  other_contact_details: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type DialCode = {
  code: string;
  country: string;
};

const initialForm: FormState = {
  full_name: '',
  age: '',
  email: '',
  social_platform: '__placeholder__',
  social_handle: '',
  country: '',
  primary_goal: '__placeholder__',
  worked_with_agency: '__placeholder__',
  earning_status: '__placeholder__',
  contact_method: 'WhatsApp',
  dial_code: '+1',
  contact_details: '',
  other_contact_method: '__placeholder__',
  other_contact_details: '',
};

const dialCodes: DialCode[] = [
  { code: '+1', country: 'United States' },
  { code: '+1', country: 'Canada' },
  { code: '+7', country: 'Russia' },
  { code: '+7', country: 'Kazakhstan' },
  { code: '+20', country: 'Egypt' },
  { code: '+27', country: 'South Africa' },
  { code: '+30', country: 'Greece' },
  { code: '+31', country: 'Netherlands' },
  { code: '+32', country: 'Belgium' },
  { code: '+33', country: 'France' },
  { code: '+34', country: 'Spain' },
  { code: '+36', country: 'Hungary' },
  { code: '+39', country: 'Italy' },
  { code: '+40', country: 'Romania' },
  { code: '+41', country: 'Switzerland' },
  { code: '+43', country: 'Austria' },
  { code: '+44', country: 'United Kingdom' },
  { code: '+45', country: 'Denmark' },
  { code: '+46', country: 'Sweden' },
  { code: '+47', country: 'Norway' },
  { code: '+48', country: 'Poland' },
  { code: '+49', country: 'Germany' },
  { code: '+51', country: 'Peru' },
  { code: '+52', country: 'Mexico' },
  { code: '+53', country: 'Cuba' },
  { code: '+54', country: 'Argentina' },
  { code: '+55', country: 'Brazil' },
  { code: '+56', country: 'Chile' },
  { code: '+57', country: 'Colombia' },
  { code: '+58', country: 'Venezuela' },
  { code: '+60', country: 'Malaysia' },
  { code: '+61', country: 'Australia' },
  { code: '+62', country: 'Indonesia' },
  { code: '+63', country: 'Philippines' },
  { code: '+64', country: 'New Zealand' },
  { code: '+65', country: 'Singapore' },
  { code: '+66', country: 'Thailand' },
  { code: '+81', country: 'Japan' },
  { code: '+82', country: 'South Korea' },
  { code: '+84', country: 'Vietnam' },
  { code: '+86', country: 'China' },
  { code: '+90', country: 'Turkey' },
  { code: '+91', country: 'India' },
  { code: '+92', country: 'Pakistan' },
  { code: '+93', country: 'Afghanistan' },
  { code: '+94', country: 'Sri Lanka' },
  { code: '+95', country: 'Myanmar' },
  { code: '+98', country: 'Iran' },
  { code: '+212', country: 'Morocco' },
  { code: '+213', country: 'Algeria' },
  { code: '+216', country: 'Tunisia' },
  { code: '+218', country: 'Libya' },
  { code: '+220', country: 'Gambia' },
  { code: '+221', country: 'Senegal' },
  { code: '+222', country: 'Mauritania' },
  { code: '+223', country: 'Mali' },
  { code: '+224', country: 'Guinea' },
  { code: '+225', country: 'Ivory Coast' },
  { code: '+226', country: 'Burkina Faso' },
  { code: '+227', country: 'Niger' },
  { code: '+228', country: 'Togo' },
  { code: '+229', country: 'Benin' },
  { code: '+230', country: 'Mauritius' },
  { code: '+231', country: 'Liberia' },
  { code: '+232', country: 'Sierra Leone' },
  { code: '+233', country: 'Ghana' },
  { code: '+234', country: 'Nigeria' },
  { code: '+235', country: 'Chad' },
  { code: '+236', country: 'Central African Republic' },
  { code: '+237', country: 'Cameroon' },
  { code: '+238', country: 'Cape Verde' },
  { code: '+239', country: 'Sao Tome and Principe' },
  { code: '+240', country: 'Equatorial Guinea' },
  { code: '+241', country: 'Gabon' },
  { code: '+242', country: 'Republic of the Congo' },
  { code: '+243', country: 'Democratic Republic of the Congo' },
  { code: '+244', country: 'Angola' },
  { code: '+245', country: 'Guinea-Bissau' },
  { code: '+248', country: 'Seychelles' },
  { code: '+249', country: 'Sudan' },
  { code: '+250', country: 'Rwanda' },
  { code: '+251', country: 'Ethiopia' },
  { code: '+252', country: 'Somalia' },
  { code: '+253', country: 'Djibouti' },
  { code: '+254', country: 'Kenya' },
  { code: '+255', country: 'Tanzania' },
  { code: '+256', country: 'Uganda' },
  { code: '+257', country: 'Burundi' },
  { code: '+258', country: 'Mozambique' },
  { code: '+260', country: 'Zambia' },
  { code: '+261', country: 'Madagascar' },
  { code: '+263', country: 'Zimbabwe' },
  { code: '+264', country: 'Namibia' },
  { code: '+265', country: 'Malawi' },
  { code: '+266', country: 'Lesotho' },
  { code: '+267', country: 'Botswana' },
  { code: '+268', country: 'Eswatini' },
  { code: '+269', country: 'Comoros' },
  { code: '+351', country: 'Portugal' },
  { code: '+352', country: 'Luxembourg' },
  { code: '+353', country: 'Ireland' },
  { code: '+354', country: 'Iceland' },
  { code: '+355', country: 'Albania' },
  { code: '+356', country: 'Malta' },
  { code: '+357', country: 'Cyprus' },
  { code: '+358', country: 'Finland' },
  { code: '+359', country: 'Bulgaria' },
  { code: '+370', country: 'Lithuania' },
  { code: '+371', country: 'Latvia' },
  { code: '+372', country: 'Estonia' },
  { code: '+373', country: 'Moldova' },
  { code: '+374', country: 'Armenia' },
  { code: '+375', country: 'Belarus' },
  { code: '+376', country: 'Andorra' },
  { code: '+377', country: 'Monaco' },
  { code: '+378', country: 'San Marino' },
  { code: '+380', country: 'Ukraine' },
  { code: '+381', country: 'Serbia' },
  { code: '+382', country: 'Montenegro' },
  { code: '+385', country: 'Croatia' },
  { code: '+386', country: 'Slovenia' },
  { code: '+389', country: 'North Macedonia' },
  { code: '+420', country: 'Czech Republic' },
  { code: '+421', country: 'Slovakia' },
  { code: '+423', country: 'Liechtenstein' },
  { code: '+971', country: 'United Arab Emirates' },
  { code: '+972', country: 'Israel' },
  { code: '+973', country: 'Bahrain' },
  { code: '+974', country: 'Qatar' },
  { code: '+975', country: 'Bhutan' },
  { code: '+976', country: 'Mongolia' },
  { code: '+977', country: 'Nepal' },
  { code: '+992', country: 'Tajikistan' },
  { code: '+993', country: 'Turkmenistan' },
  { code: '+994', country: 'Azerbaijan' },
  { code: '+995', country: 'Georgia' },
  { code: '+996', country: 'Kyrgyzstan' },
  { code: '+998', country: 'Uzbekistan' },
];

const selectClasses = 'bg-neutral-900 text-white border-neutral-800';

const LINK_PATTERN = /(https?:\/\/|www\.|\.com|\.me)/i;

const otherContactPlaceholders: Record<Exclude<OtherContactMethod, '__placeholder__'>, string> = {
  Telegram: '@username, phone number, or t.me link',
  Snapchat: '@username or profile link',
  'SMS / iMessage': '+0 123 456 7890 (include country code)',
  Discord: '@username or profile link',
  'X (Twitter)': '@username or profile link',
  TikTok: '@username or profile link',
};

const looksLikePhoneNumber = (value: string): boolean => /^[\s+0-9().-]+$/.test(value.trim()) && /[0-9]/.test(value.trim());

const normalizeHandle = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  if (trimmed.startsWith('@')) return trimmed;
  return `@${trimmed}`;
};

export default function ApplicationForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [success, setSuccess] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setSubmissionError('');
  };

  const normalizeSocialHandle = () => {
    if (!form.social_handle.trim()) return;
    if (LINK_PATTERN.test(form.social_handle)) return;
    update('social_handle', normalizeHandle(form.social_handle));
  };

  const normalizeOtherContactDetails = () => {
    if (!form.other_contact_details.trim()) return;
    const value = form.other_contact_details.trim();
    if (value.toLowerCase().startsWith('http://') || value.toLowerCase().startsWith('https://')) return;
    if (looksLikePhoneNumber(value)) return;
    update('other_contact_details', normalizeHandle(value));
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const age = Number(form.age);

    if (!form.full_name.trim()) nextErrors.full_name = 'Please enter your full name.';
    if (!form.age) nextErrors.age = 'Please enter your age.';
    else if (!Number.isInteger(age) || age < 18) nextErrors.age = 'You must be 18 or older.';
    if (!form.email.trim()) nextErrors.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Please enter a valid email address.';
    if (!form.social_platform || form.social_platform === '__placeholder__') nextErrors.social_platform = 'Please select your main social media platform.';
    if (!form.social_handle.trim()) nextErrors.social_handle = 'Please enter your handle.';
    else if (LINK_PATTERN.test(form.social_handle)) nextErrors.social_handle = 'Please enter your @username, not a link.';
    if (!form.country.trim()) nextErrors.country = 'Please enter your country.';
    if (!form.primary_goal || form.primary_goal === '__placeholder__') nextErrors.primary_goal = 'Please select your primary goal.';
    if (!form.worked_with_agency || form.worked_with_agency === '__placeholder__') nextErrors.worked_with_agency = 'Please select an option.';
    if (!form.earning_status || form.earning_status === '__placeholder__') nextErrors.earning_status = 'Please select your current earning status.';
    if (!form.contact_details.trim()) nextErrors.contact_details = 'Please enter your WhatsApp number.';
    if (!form.other_contact_method || form.other_contact_method === '__placeholder__') nextErrors.other_contact_method = 'Please select another contact method.';
    if (form.other_contact_method && form.other_contact_method !== '__placeholder__' && !form.other_contact_details.trim()) nextErrors.other_contact_details = 'Please enter your contact details.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.social_handle.trim() && !LINK_PATTERN.test(form.social_handle) && !form.social_handle.startsWith('@')) {
      update('social_handle', normalizeHandle(form.social_handle));
    }
    if (form.other_contact_details.trim()) {
      const value = form.other_contact_details.trim();
      if (!value.toLowerCase().startsWith('http://') && !value.toLowerCase().startsWith('https://') && !looksLikePhoneNumber(value) && !value.startsWith('@')) {
        update('other_contact_details', normalizeHandle(value));
      }
    }

    if (!validate()) return;

    setSubmitting(true);
    setSubmissionError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSuccess(true);
    } catch {
      setSubmissionError('We could not send your application. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase = 'w-full bg-white/[0.03] border rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/30 transition-all duration-200 outline-none focus:border-white/40 focus:bg-white/[0.05]';
  const inputBorder = (field: keyof FormState) => errors[field] ? 'border-red-400/60' : 'border-white/10';
  const labelBase = 'block text-xs font-medium tracking-wide uppercase text-white/50 mb-2';
  const selectProps = { style: { colorScheme: 'dark' as const } };

  if (success) {
    return (
      <section id="application" className="py-10 sm:py-32 px-6 bg-jet-black border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col items-center justify-center text-center py-16 px-6 border border-white/10 rounded-2xl bg-white/[0.01] animate-fade-in">
            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-8">
              <Check className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Application Received</h3>
            <p className="text-white/50 font-light max-w-md leading-relaxed">
              Thank you for applying. Our team will review your application and reach out to you within 24 hours.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="application" className="py-10 sm:py-32 px-6 bg-jet-black border-t border-white/5">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-sm tracking-[0.3em] uppercase text-white/40 font-medium">10</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <h2 className="font-extrabold tracking-tight leading-[1.1] mb-8 text-center" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontStyle: 'italic' }}>
          <span style={{ color: '#ff1493' }}>One Message Can </span>
          <span style={{ color: '#ffffff' }}>
            <span style={{ color: '#ffffff' }}>Change</span> Everything.
          </span>
          <br />
          <span style={{ color: '#ff1493' }}>Apply </span>Now
          <br />
        </h2>
        <p className="text-center text-lg text-white/60 font-light leading-relaxed mb-12 max-w-xl mx-auto" style={{ fontSize: '25px', fontWeight: 700 }}>
          <span style={{ fontSize: '20px', fontWeight: 400 }}>
            No commitments yet - just a chill conversation to see whether this fits your life and your goals. If it does - your journey to success begins.
          </span>
        </p>
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div>
            <label className={labelBase} htmlFor="full_name">First Name *</label>
            <input id="full_name" type="text" value={form.full_name} onChange={(event) => update('full_name', event.target.value)} placeholder="Your first name" className={`${inputBase} ${inputBorder('full_name')}`} />
            {errors.full_name && <p className="mt-1.5 text-xs text-red-400">{errors.full_name}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="age">Age * <span className="text-white/30 normal-case font-normal">(Must be 18+)</span></label>
            <input id="age" type="number" min={18} value={form.age} onChange={(event) => update('age', event.target.value)} placeholder="e.g. 21" className={`${inputBase} ${inputBorder('age')}`} />
            {errors.age && <p className="mt-1.5 text-xs text-red-400">{errors.age}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="email">Email *</label>
            <input id="email" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="youremail@example.com" className={`${inputBase} ${inputBorder('email')}`} />
            {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="social_platform">Your Main And Most Active Social Media Platform *</label>
            <select id="social_platform" value={form.social_platform} onChange={(event) => update('social_platform', event.target.value as SocialPlatform)} className={`${inputBase} ${selectClasses} ${inputBorder('social_platform')} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="__placeholder__" disabled hidden>Select</option>
              <option className={selectClasses} value="Instagram">Instagram</option>
              <option className={selectClasses} value="TikTok">TikTok</option>
              <option className={selectClasses} value="X">X</option>
            </select>
            {errors.social_platform && <p className="mt-1.5 text-xs text-red-400">{errors.social_platform}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="social_handle">Your Handle On That Platform *</label>
            <input id="social_handle" type="text" value={form.social_handle} onChange={(event) => update('social_handle', event.target.value)} onBlur={normalizeSocialHandle} placeholder="@username" className={`${inputBase} ${inputBorder('social_handle')}`} />
            {errors.social_handle && <p className="mt-1.5 text-xs text-red-400">{errors.social_handle}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="country">Country *</label>
            <input id="country" type="text" value={form.country} onChange={(event) => update('country', event.target.value)} placeholder="e.g. United States" className={`${inputBase} ${inputBorder('country')}`} />
            {errors.country && <p className="mt-1.5 text-xs text-red-400">{errors.country}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="primary_goal">Primary Goal *</label>
            <select id="primary_goal" value={form.primary_goal} onChange={(event) => update('primary_goal', event.target.value)} className={`${inputBase} ${selectClasses} ${inputBorder('primary_goal')} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="__placeholder__" disabled hidden>Select</option>
              <option className={selectClasses} value="Part-time schedule — steady monthly growth (20+ hrs/week)">Part-time schedule — steady monthly growth (20+ hrs/week)</option>
              <option className={selectClasses} value="Full-time schedule — scale across 11 platforms (30+ hrs/week)">Full-time schedule — scale across 11 platforms (30+ hrs/week)</option>
              <option className={selectClasses} value="Switching from solo / another agency (ready to scale)">Switching from solo / another agency (ready to scale)</option>
              <option className={selectClasses} value="Not sure yet — help me decide what suits best for my current situation">Not sure yet — help me decide what suits best for my current situation</option>
            </select>
            {errors.primary_goal && <p className="mt-1.5 text-xs text-red-400">{errors.primary_goal}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="worked_with_agency">Worked With An Agency Before? *</label>
            <select id="worked_with_agency" value={form.worked_with_agency} onChange={(event) => update('worked_with_agency', event.target.value)} className={`${inputBase} ${selectClasses} ${inputBorder('worked_with_agency')} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="__placeholder__" disabled hidden>Select</option>
              <option className={selectClasses} value="No, I'm new to this">No, I'm new to this</option>
              <option className={selectClasses} value="Yes, in the past">Yes, in the past</option>
              <option className={selectClasses} value="Yes, currently signed">Yes, currently signed</option>
            </select>
            {errors.worked_with_agency && <p className="mt-1.5 text-xs text-red-400">{errors.worked_with_agency}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="earning_status">Current Earning Status As A Creator *</label>
            <select id="earning_status" value={form.earning_status} onChange={(event) => update('earning_status', event.target.value)} className={`${inputBase} ${selectClasses} ${inputBorder('earning_status')} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="__placeholder__" disabled hidden>Select</option>
              <option className={selectClasses} value="Never started before">Never started before</option>
              <option className={selectClasses} value="In process of setting up">In process of setting up</option>
              <option className={selectClasses} value="Under $5,000/mo">Under $5,000/mo</option>
              <option className={selectClasses} value="$5,000–$25,000/mo">$5,000–$25,000/mo</option>
              <option className={selectClasses} value="$25,000+/mo">$25,000+/mo</option>
            </select>
            {errors.earning_status && <p className="mt-1.5 text-xs text-red-400">{errors.earning_status}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="contact_method">Contact details *</label>
            <select id="contact_method" value={form.contact_method} onChange={(event) => update('contact_method', event.target.value as 'WhatsApp')} className={`${inputBase} ${selectClasses} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="WhatsApp">WhatsApp</option>
            </select>
          </div>

          <div>
            <label className={labelBase} htmlFor="contact_details">WhatsApp Number (Please select the country code before the number +) *</label>
            <div className="flex gap-3">
              <select value={form.dial_code} onChange={(event) => update('dial_code', event.target.value)} className={`${inputBase} ${selectClasses} appearance-none cursor-pointer !w-[112px] !min-w-0 shrink-0 overflow-hidden`} style={{ ...selectProps.style, width: '112px', minWidth: '112px', maxWidth: '112px', flex: '0 0 112px', textOverflow: 'clip' }} aria-label="WhatsApp country code">
                {dialCodes.map(({ code, country }) => <option className={selectClasses} key={`${code}-${country}`} value={code}>{code} ({country === 'United States' ? 'USA' : country.includes(' ') ? country.split(/\s+/).map((word) => word[0]).join('').slice(0, 3).toUpperCase() : country.slice(0, 2).toUpperCase()})</option>)}
              </select>
              <input id="contact_details" type="tel" value={form.contact_details} onChange={(event) => update('contact_details', event.target.value)} placeholder="Type your number" className={`${inputBase} ${inputBorder('contact_details')}`} />
            </div>
            {errors.contact_details && <p className="mt-1.5 text-xs text-red-400">{errors.contact_details}</p>}
          </div>

          <div>
            <label className={labelBase} htmlFor="other_contact_method">Other Contact Details *</label>
            <select id="other_contact_method" value={form.other_contact_method} onChange={(event) => {
              update('other_contact_method', event.target.value as OtherContactMethod);
              update('other_contact_details', '');
            }} className={`${inputBase} ${selectClasses} ${inputBorder('other_contact_method')} appearance-none cursor-pointer`} {...selectProps}>
              <option className={selectClasses} value="__placeholder__" disabled hidden>Select</option>
              <option className={selectClasses} value="Telegram">Telegram</option>
              <option className={selectClasses} value="Snapchat">Snapchat</option>
              <option className={selectClasses} value="SMS / iMessage">SMS / iMessage</option>
              <option className={selectClasses} value="Discord">Discord</option>
              <option className={selectClasses} value="X (Twitter)">X (Twitter)</option>
              <option className={selectClasses} value="TikTok">TikTok</option>
            </select>
            {errors.other_contact_method && <p className="mt-1.5 text-xs text-red-400">{errors.other_contact_method}</p>}
          </div>

          {form.other_contact_method && form.other_contact_method !== '__placeholder__' && (
            <div>
              <label className={labelBase} htmlFor="other_contact_details">{form.other_contact_method} Details *</label>
              <input id="other_contact_details" type="text" value={form.other_contact_details} onChange={(event) => update('other_contact_details', event.target.value)} onBlur={normalizeOtherContactDetails} placeholder={otherContactPlaceholders[form.other_contact_method]} className={`${inputBase} ${inputBorder('other_contact_details')}`} />
              {errors.other_contact_details && <p className="mt-1.5 text-xs text-red-400">{errors.other_contact_details}</p>}
            </div>
          )}

          <div className="flex items-start gap-2.5 text-xs text-white/40">
            <Lock className="w-4 h-4 mt-0.5 shrink-0 text-white/40" strokeWidth={1.5} />
            <span>Only to reach out to you. Never sold, shared, or rented to third parties.</span>
          </div>

          {submissionError && <p className="text-sm text-red-400 text-center" role="alert">{submissionError}</p>}

          <div className="pt-4">
            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide uppercase transition-all duration-300 rounded-full bg-[#ff1493] text-black hover:bg-[#ff1493]/90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:hover:scale-100">
              {submitting ? <><Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.5} /> Submitting...</> : 'Submit Application'}
            </button>
          </div>

          <p className="text-center text-xs text-white/30 font-light leading-relaxed max-w-lg mx-auto pt-2">
            All information submitted in this application is used solely to review your inquiry and reach out to you regarding your application. Your details are strictly confidential and are never sold, rented, or shared with third parties.
          </p>
        </form>
      </div>
    </section>
  );
}
