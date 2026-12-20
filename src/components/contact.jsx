import { useState } from "react";
import { translations } from "../translations";
import Reveal from "./Reveal";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

const Contact = ({ language, siteSettings }) => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState(null); // null | 'sent' | 'mailto'
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState(null);

    const isMl = language === 'ml';
    const headingClass = isMl ? 'font-ml' : 'font-display';
    const contactEmail = siteSettings?.email || "Mindempowered2020@gmail.com";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const buildMailtoHref = () => {
        const subject = encodeURIComponent(formData.subject || `Website Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(contactEmail);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard unavailable
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (FORMSPREE_ID) {
            setIsSending(true);
            try {
                const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    setStatus('sent');
                    setFormData({ name: '', email: '', subject: '', message: '' });
                } else {
                    throw new Error("Failed to send message");
                }
            } catch {
                setError(
                    language === 'en'
                        ? `Could not send automatically. Please email us directly at ${contactEmail}.`
                        : `സന്ദേശം അയയ്ക്കുന്നതിൽ പരാജയപ്പെട്ടു. ദയവായി ${contactEmail}-ലേക്ക് ഇമെയിൽ ചെയ്യുക.`
                );
            } finally {
                setIsSending(false);
            }
            return;
        }

        window.location.href = buildMailtoHref();
        setStatus('mailto');
    };

    const inputClass =
        "w-full px-4 py-2.5 bg-[#fdfbf5] border border-[#eadfce] rounded-xl text-[#461711] placeholder-[#9c8279] focus:bg-white focus:ring-2 focus:ring-[#ff7612]/25 focus:border-[#ff7612] outline-none transition-all duration-200";

    return (
        <div className="w-full">
            <Reveal className="max-w-2xl mb-14">
                <p className="me-eyebrow mb-4">
                    {isMl ? 'ബന്ധപ്പെടുക' : 'Contact Us'}
                </p>
                <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.1]`}>
                    {translations.faq.contactTitle[language]}
                </h2>
                <p className={`${isMl ? 'font-ml' : ''} mt-4 text-base sm:text-lg text-[#6f544b] leading-relaxed`}>
                    {translations.faq.contactSubtitle[language]}
                </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Contact details + map */}
                <Reveal className="lg:col-span-5 space-y-5">
                    <div className="me-card p-6 sm:p-7 space-y-5">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[#f5efe2] border border-[#eadfce] text-[#ff7612] flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6f544b]">Email</p>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="text-sm sm:text-base font-semibold text-[#461711] hover:text-[#ff7612] transition-colors break-all"
                                >
                                    {contactEmail}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[#f5efe2] border border-[#eadfce] text-[#ff7612] flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6f544b]">Address</p>
                                <p className="text-sm text-[#5a4038] leading-relaxed whitespace-pre-wrap mt-0.5">
                                    {siteSettings?.address || "ERRA 34, Elamana Road,\nTripunithura, Ernakulam,\nKerala 682301"}
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[#f0e7d8] flex items-center gap-2.5">
                            <a
                                href={siteSettings?.linkedin_url || "https://www.linkedin.com/company/mind-empowered/"}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-10 h-10 rounded-xl bg-[#f5efe2] text-[#461711] hover:bg-[#461711] hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                            <a
                                href={siteSettings?.instagram_url || "https://www.instagram.com/mind.empowered/"}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-xl bg-[#f5efe2] text-[#461711] hover:bg-[#461711] hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.25-9.75a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" />
                                </svg>
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="ml-auto px-3.5 py-2 rounded-xl bg-[#f5efe2] text-[#461711] hover:bg-[#ff7612] hover:text-white text-xs font-semibold transition-colors"
                            >
                                {copied ? 'Copied!' : 'Copy email'}
                            </button>
                        </div>
                    </div>

                    <div className="me-card w-full h-56 overflow-hidden">
                        <iframe
                            title="Mind Empowered Location"
                            src={
                                siteSettings?.map_url ||
                                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.941656828594!2d76.3312061!3d9.9387431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08739958997381%3A0x6bba92053f317b6a!2sElamana%20Rd%2C%20Thrippunithura%2C%20Ernakulam%2C%20Kerala!5e0!3m2!1sen!2sin!4v1710150000000!5m2!1sen!2sin"
                            }
                            className="w-full h-full border-none"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </Reveal>

                {/* Right: Contact Form */}
                <Reveal delay={80} className="lg:col-span-7">
                    <div className="me-card overflow-hidden">
                        <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
                        <div className="p-7 sm:p-9">
                            {status ? (
                                <div className="py-10 text-center space-y-4">
                                    <div className="w-14 h-14 mx-auto rounded-full bg-[#f5efe2] text-[#ff7612] flex items-center justify-center">
                                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className={`${headingClass} text-2xl font-bold text-[#461711]`}>
                                        {status === 'sent'
                                            ? (language === 'en' ? 'Message Sent!' : 'സന്ദേശം അയച്ചു!')
                                            : (language === 'en' ? 'Email Draft Ready' : 'ഇമെയിൽ ഡ്രാഫ്റ്റ് തയ്യാർ')}
                                    </h3>
                                    <p className={`${isMl ? 'font-ml' : ''} text-sm sm:text-base text-[#6f544b] max-w-md mx-auto`}>
                                        {status === 'sent'
                                            ? (language === 'en'
                                                ? "Thank you for reaching out. Our team will get back to you shortly."
                                                : "ബന്ധപ്പെട്ടതിന് നന്ദി. ഞങ്ങളുടെ ടീം ഉടൻ മറുപടി നൽകും.")
                                            : (language === 'en'
                                                ? `Your email app should open with your message addressed to ${contactEmail}. If it didn't, copy our email or click below.`
                                                : `നിങ്ങളുടെ ഇമെയിൽ ആപ്പിൽ ${contactEmail}-ലേക്കുള്ള സന്ദേശം തുറന്നുവരും.`)}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                                        {status === 'mailto' && (
                                            <a href={buildMailtoHref()} className="me-btn-primary px-5 py-2.5 text-sm">
                                                Open Email App
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setStatus(null);
                                                if (status === 'mailto') {
                                                    setFormData({ name: '', email: '', subject: '', message: '' });
                                                }
                                            }}
                                            className="me-btn-outline px-5 py-2.5 text-sm"
                                        >
                                            {language === 'en' ? 'Send Another Message' : 'മറ്റൊരു സന്ദേശം അയയ്ക്കുക'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h3 className={`${headingClass} text-2xl font-bold text-[#461711] mb-6`}>
                                        {translations.faq.formTitle[language]}
                                    </h3>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#6f544b] mb-1.5">
                                                    {translations.faq.formName[language]}
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#6f544b] mb-1.5">
                                                    {translations.faq.formEmail[language]}
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#6f544b] mb-1.5">
                                                {translations.faq.formSubject[language]}
                                            </label>
                                            <input
                                                id="contact-subject"
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className={inputClass}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#6f544b] mb-1.5">
                                                {translations.faq.formMessage[language]}
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows="5"
                                                className={`${inputClass} resize-none`}
                                            />
                                        </div>

                                        {error && (
                                            <p className="text-sm font-medium text-[#b33224]">{error}</p>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={isSending}
                                            className={`me-btn-dark w-full px-6 py-3 text-sm disabled:opacity-60 ${isMl ? 'font-ml' : ''}`}
                                        >
                                            {isSending
                                                ? (language === 'en' ? 'Sending...' : 'അയയ്ക്കുന്നു...')
                                                : translations.faq.formButton[language]}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    );
};

export default Contact;
