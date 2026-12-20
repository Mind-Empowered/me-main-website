import { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom';
import { translations } from '../translations';
import Reveal from './Reveal';

const coachFilenames = [
    "Akhil T S, Kerala.jpeg", "Angana Mukherjee Sharma, Mumbai.jpeg", "Anoop Krishnan, Canada.jpeg",
    "Anu Suraj, Kochi.jpeg", "Anupama Menon,United Kingdom.jpg", "Arjun Gupta, Delhi.jpeg",
    "Asha Khatri, Jaipur.jpeg", "Ashika Shetty, Bengaluru.jpg", "Ashrita Mahajan,Vadodara.jpeg",
    "Ashwini N.V, Bengaluru.jpeg", "Atika Shukla,Singapore .jpeg", "Avani Prasad,Ranchi .jpeg",
    "Aysha Nawreen,Hyderabad.jpeg", "B V Ramalakshmi,Kerala.jpeg", "Bharti Jaravta,Gurgaon.png",
    "Charumathi.png", "Cini Padmanabhan,Kerala.jpeg", "Cristelle Hart Singh,Kerala.jpeg",
    "Dhanya Ravi,Bengaluru .jpeg", "Dr. Ananya Sinha, Bengaluru.jpeg", "Dr. Sowmya Putturaju,Bengaluru .jpeg",
    "Dr. Vani Kulhalli,Mumbai.jpeg", "Dr. Vishal Indla,Hyderabad .jpeg", "Dr.Bino Mary Chacko,Kerala.jpeg",
    "Dr.Femi Abdulla, Kerala.jpeg", "Dr.Pramod Chandran,Kerala.png", "Dr.Pritesh Goutam, Bhopal.png",
    "Dr.Priya Nair, Hyderabad.jpeg", "Dr.Priya Puri, Kolkatta.jpeg", "Dr.Saroj Menon,Kerala.jpeg",
    "Dr.Sneha Naik Samant, Mumbai.png", "Eeshani Chakraverty, Mumbai.png", "Gajalakshmi K, Tamilnadu .JPG",
    "Gayathri,Kerala.jpeg", "Himaja A,Bengaluru.jpeg", "Jaya Nila,Bengaluru.jpeg",
    "Jennifer Tavares,Bengaluru.jpeg", "Jereesh Elias,UAE .jpeg", "Katherine David,Chennai.jpeg",
    "Kavya EcoFeminist, Kerala.jpeg", "Krishnan Nair, Bengaluru.jpeg", "Lakshmi Kashyap,Bengaluru.jpeg",
    "Manasa Ram, Vishakhapatnam.jpeg", "Manjiri Deshpande Shenoy,Mumbai.jpeg", "Manju Goel, Bengaluru.jpeg",
    "Mariya Biju,Kerala.jpeg", "Maxine Jardiner, Australia .png", "Meghna Girish, Kerala.png",
    "Mukund Nair,Gurugram.png"
];

const s3BucketURL = "https://me-website-assets.s3.ap-south-1.amazonaws.com/trainers/";

const parseCoach = (filename) => {
    const raw = filename.substring(0, filename.lastIndexOf('.')).trim();
    const parts = raw.split(',').map((s) => s.trim());
    return {
        filename,
        name: parts[0],
        location: parts.slice(1).join(', '),
    };
};

const allCoaches = coachFilenames.map(parseCoach);

const MemberModal = ({ member, language, onClose }) => {
    const isMl = language === 'ml';
    const headingClass = isMl ? 'font-ml' : 'font-display';

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    if (!member) return null;

    return ReactDOM.createPortal(
        <div
            className="me-modal-backdrop fixed inset-0 z-[9999] bg-[#2f0f0b]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
            role="dialog"
            aria-modal="true"
            aria-label={member.name[language]}
        >
            <div className="me-modal-panel relative bg-[#fdfbf5] rounded-[20px] max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#eadfce]">
                <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612]" />
                <div className="p-7 sm:p-8">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="absolute top-4 right-4 p-2 rounded-xl text-[#6f544b] hover:text-[#461711] hover:bg-[#f5efe2] transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#ffdb5b]/45 mb-5 bg-[#f5efe2] shadow-md">
                            <img
                                src={member.image}
                                alt={member.name[language]}
                                decoding="async"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className={`${headingClass} text-2xl font-bold text-[#461711]`}>
                            {member.name[language]}
                        </h3>
                        <span className="mt-2 px-3.5 py-1 rounded-full bg-[#f5efe2] border border-[#eadfce] text-[#ff7612] text-xs font-semibold">
                            {member.role[language]}
                        </span>
                        <p className={`${isMl ? 'font-ml' : ''} mt-5 text-[#5a4038] text-sm sm:text-base leading-relaxed`}>
                            {member.bio[language]}
                        </p>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const AllCoachesModal = ({ language, onClose }) => {
    const [query, setQuery] = useState('');
    const isMl = language === 'ml';
    const headingClass = isMl ? 'font-ml' : 'font-display';

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return allCoaches;
        return allCoaches.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.location.toLowerCase().includes(q)
        );
    }, [query]);

    return ReactDOM.createPortal(
        <div
            className="me-modal-backdrop fixed inset-0 z-[9999] bg-[#2f0f0b]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
            role="dialog"
            aria-modal="true"
            aria-label={translations.team.coachesTitle[language]}
        >
            <div className="me-modal-panel bg-[#fdfbf5] rounded-[20px] max-w-5xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-[#eadfce] overflow-hidden">
                <div className="h-[3px] w-full bg-gradient-to-r from-[#ff7612] via-[#ffdb5b] to-[#ff7612] flex-shrink-0" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-[#eadfce] bg-white">
                    <div>
                        <h3 className={`${headingClass} text-xl sm:text-2xl font-bold text-[#461711]`}>
                            {translations.team.coachesTitle[language]} ({allCoaches.length})
                        </h3>
                        <p className={`${isMl ? 'font-ml' : ''} text-xs sm:text-sm text-[#6f544b] mt-0.5`}>
                            {translations.team.coachesSubtitle[language]}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by name or city..."
                            className="w-full sm:w-56 px-3.5 py-2 rounded-xl bg-[#fdfbf5] border border-[#eadfce] text-sm text-[#461711] placeholder-[#9c8279] focus:outline-none focus:ring-2 focus:ring-[#ff7612]/35 focus:border-[#ff7612]"
                        />
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close coaches directory"
                            className="p-2 rounded-xl text-[#6f544b] hover:text-[#461711] hover:bg-[#f5efe2] transition-colors flex-shrink-0"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {filtered.map((coach) => (
                        <div key={coach.filename} className="me-card p-3 text-center">
                            <div className="aspect-square rounded-xl overflow-hidden bg-[#f5efe2] mb-2.5">
                                <img
                                    src={`${s3BucketURL}${coach.filename}`}
                                    alt={coach.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                            <p className="text-sm font-semibold text-[#461711] truncate">{coach.name}</p>
                            {coach.location && (
                                <p className="text-[11px] text-[#6f544b] mt-0.5 truncate">{coach.location}</p>
                            )}
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <p className="col-span-full text-center text-sm text-[#6f544b] py-10">
                            No coaches match "{query}".
                        </p>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};

const Team = ({ language }) => {
    const [selectedMember, setSelectedMember] = useState(null);
    const [showAllCoaches, setShowAllCoaches] = useState(false);
    const isMl = language === 'ml';
    const headingClass = isMl ? 'font-ml' : 'font-display';
    const featuredCoaches = allCoaches.slice(0, 8);

    return (
        <div className="w-full">
            {/* Core Team Header */}
            <Reveal className="max-w-2xl mb-14">
                <p className="me-eyebrow mb-4">
                    {isMl ? 'നേതൃത്വം' : 'People & Leadership'}
                </p>
                <h2 className={`${headingClass} text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#461711] tracking-[-0.02em] leading-[1.1]`}>
                    {translations.team.title[language]}
                </h2>
                <p className={`${isMl ? 'font-ml' : ''} mt-4 text-base sm:text-lg text-[#6f544b] leading-relaxed`}>
                    {translations.team.subtitle[language]}
                </p>
            </Reveal>

            {/* Uniform Core Team Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {translations.teamMembers.map((member, idx) => (
                    <Reveal key={member.key} delay={(idx % 4) * 60} className="h-full">
                        <button
                            type="button"
                            onClick={() => setSelectedMember(member)}
                            className="group me-card-interactive w-full h-full p-5 sm:p-6 text-center flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                        >
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#f5efe2] ring-2 ring-[#eadfce] group-hover:ring-[#ff7612]/60 transition-all duration-300 mb-4 flex-shrink-0">
                                <img
                                    src={member.image}
                                    alt={member.name[language]}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>
                            <h3 className={`${headingClass} text-base sm:text-[18px] font-bold text-[#461711]`}>
                                {member.name[language]}
                            </h3>
                            <p className={`${isMl ? 'font-ml' : ''} text-xs font-medium text-[#ff7612] mt-1 line-clamp-2`}>
                                {member.role[language]}
                            </p>
                            <span className="mt-auto pt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#6f544b] group-hover:text-[#461711] transition-colors">
                                {isMl ? 'കൂടുതൽ' : 'Read bio'}
                                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </span>
                        </button>
                    </Reveal>
                ))}
            </div>

            {/* Compact Featured Coaches Strip */}
            <Reveal delay={60} className="mt-16 pt-12 border-t border-[#eadfce]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h3 className={`${headingClass} text-2xl sm:text-3xl font-bold text-[#461711]`}>
                            {translations.team.coachesTitle[language]}
                        </h3>
                        <p className={`${isMl ? 'font-ml' : ''} mt-1.5 text-sm sm:text-base text-[#6f544b] max-w-xl`}>
                            {translations.team.coachesSubtitle[language]}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowAllCoaches(true)}
                        className="me-btn-outline self-start sm:self-auto px-5 py-2.5 text-sm whitespace-nowrap"
                    >
                        {isMl
                            ? `എല്ലാ ${allCoaches.length} പരിശീലകരും`
                            : `View all ${allCoaches.length} coaches`}
                    </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                    {featuredCoaches.map((coach) => (
                        <button
                            key={coach.filename}
                            type="button"
                            onClick={() => setShowAllCoaches(true)}
                            className="group text-center focus:outline-none"
                        >
                            <div className="me-card-interactive aspect-square overflow-hidden p-0 mb-2.5 rounded-2xl">
                                <img
                                    src={`${s3BucketURL}${coach.filename}`}
                                    alt={coach.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>
                            <p className="text-xs font-semibold text-[#461711] group-hover:text-[#ff7612] transition-colors truncate">{coach.name}</p>
                            {coach.location && (
                                <p className="text-[10px] text-[#6f544b] truncate">{coach.location}</p>
                            )}
                        </button>
                    ))}
                </div>
            </Reveal>

            {selectedMember && (
                <MemberModal
                    member={selectedMember}
                    language={language}
                    onClose={() => setSelectedMember(null)}
                />
            )}

            {showAllCoaches && (
                <AllCoachesModal
                    language={language}
                    onClose={() => setShowAllCoaches(false)}
                />
            )}
        </div>
    );
};

export default Team;
