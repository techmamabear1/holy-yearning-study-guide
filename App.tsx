import React, { useState, useEffect } from 'react';
import { 
  Play, 
  BookOpen, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  Heart, 
  Calendar, 
  Layers, 
  ExternalLink, 
  Info, 
  ChevronRight, 
  ChevronDown, 
  X, 
  Printer, 
  Share2, 
  Check,
  MessageSquare,
  FileText,
  Edit3,
  Cloud,
  Loader2,
  Mail
} from 'lucide-react';

// Static Data
const WAIT_TYPES = [
  { id: 'obedient', label: 'Obedient', description: 'Waiting as an act of active submission to God\'s command.' },
  { id: 'desperate', label: 'Desperate', description: 'A cry for intervention when resources have run dry.' },
  { id: 'hopeful', label: 'Hopeful', description: 'Expectant waiting rooted in the character of the Promise-maker.' },
  { id: 'endurance', label: 'Endurance', description: 'The steady stamina required for the long-suffering seasons.' },
  { id: 'warfare', label: 'Warfare', description: 'Holding ground while the spiritual battle unfolds in the unseen.' },
  { id: 'punishment', label: 'Punishment', description: 'A corrective delay intended to refine and realign the heart.' },
  { id: 'preparational', label: 'Preparational', description: 'God building the character required to sustain the coming promise.' },
  { id: 'corporate', label: 'Corporate', description: 'A shared season of waiting for a community or family.' }
];

const SCRIPTURE_AUDIT = [
  { 
    ref: "Habakkuk 1 & 2:3", 
    theme: "The Appointed Time",
    text: "For still the vision awaits its appointed time; it hastens to the end—it will not lie. If it seems slow, wait for it; it will surely come; it will not delay. (Habakkuk 2:3 ESV)"
  },
  { 
    ref: "Galatians 4:4", 
    theme: "The Fullness of Time",
    text: "But when the fullness of time had come, God sent forth his Son, born of woman, born under the law. (ESV)"
  },
  { 
    ref: "2 Peter 3:9", 
    theme: "The Patience of God",
    text: "The Lord is not slow to fulfill his promise as some count slowness, but is patient toward you, not wishing that any should perish, but that all should reach repentance. (ESV)"
  },
  { 
    ref: "Psalm 27:14", 
    theme: "Wait on the Lord",
    text: "Wait for the Lord; be strong, and let your heart take courage; wait for the Lord! (ESV)"
  }
];

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedWaitType, setSelectedWaitType] = useState(null);
  const [selectedVerse, setSelectedVerse] = useState(null);
  const [copyStatus, setCopyStatus] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [reflections, setReflections] = useState({
    waitingType: '',
    delayVsDenial: '',
    capacityBuilding: '',
    capacityDetails: '',
    hardestPart: '',
    timingLesson: '',
    specificWaiting: '',
    obediencePlan: '',
    episodeNotes: ''
  });

  const shareUrl = "https://thirstwithhunger.institute/the-holy-delay/";

  const colors = {
    navy: '#1c3440',
    sand: '#dfdad6',
    bronze: '#b1764c',
    white: '#ffffff',
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleReflect = (key, val) => {
    setReflections(prev => ({ ...prev, [key]: val }));
  };

  const handlePrint = () => {
    window.print();
  };

  const generateReflectionText = () => {
    const r = reflections;
    return `THE HOLY DELAY REFLECTIONS\n` +
           `Thirst With Hunger Institute\n` +
           `---------------------------------------------\n\n` +
           `1. WAITING SEASON: ${r.waitingType || 'Not specified'}\n\n` +
           `2. HEART CHECK: ${r.delayVsDenial || 'Not specified'}\n\n` +
           `3. EPISODE NOTES:\n${r.episodeNotes || 'No notes taken'}\n\n` +
           `4. CAPACITY BUILDING: ${r.capacityBuilding || 'Not specified'}\n\n` +
           `5. DETAILS: ${r.capacityDetails || 'Not specified'}\n\n` +
           `6. LESSON ON TIMING: ${r.timingLesson || 'Not specified'}\n\n` +
           `7. HARDEST PART: ${r.hardestPart || 'Not specified'}\n\n` +
           `8. CURRENT PETITION: ${r.specificWaiting || 'Not specified'}\n\n` +
           `9. OBEDIENCE ACTION: ${r.obediencePlan || 'Not specified'}\n\n` +
           `---------------------------------------------\n` +
           `Study Guide: ${shareUrl}`;
  };

  const handleEmail = () => {
    const subject = encodeURIComponent("My Holy Delay Reflections");
    const body = encodeURIComponent(generateReflectionText());
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleLinkOnly = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'The Holy Delay Study Guide',
          url: shareUrl
        });
      } catch (err) {
        copyToClipboard(shareUrl, "Link Copied!");
      }
    } else {
      copyToClipboard(shareUrl, "Link Copied!");
    }
  };

  const copyToClipboard = (content, message) => {
    const el = document.createElement('textarea');
    el.value = content;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2000);
  };

  return (
    <div className="min-h-screen selection:bg-[#b1764c] selection:text-white pb-20 overflow-x-hidden" style={{ backgroundColor: colors.sand, color: colors.navy, fontFamily: '"TT Fors", sans-serif' }}>
      
      <style>
        {`
          @media print {
            nav, .no-print, iframe, .action-btns, button { display: none !important; }
            main { padding: 0 !important; width: 100% !important; max-width: 100% !important; }
            body { background-color: white !important; }
            section { break-inside: avoid; border: 1px solid #eee !important; margin-bottom: 2rem !important; padding: 2rem !important; }
            .bg-white, .bg-stone-50 { background-color: white !important; }
            textarea, select, input { border: 1px solid #ccc !important; }
          }
          .tab-content { animation: fadeIn 0.4s ease-out; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        `}
      </style>

      {/* Header Section */}
      <header className="py-10 md:py-20 px-4 md:px-6 text-center border-b border-opacity-10 border-[#1c3440]" style={{ backgroundColor: colors.white }}>
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <p className="uppercase tracking-[0.4em] text-[10px] md:text-xs font-black mb-4 md:mb-6" style={{ color: colors.bronze }}>Thirst With Hunger Podcast</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 md:mb-6 italic tracking-tight leading-tight" style={{ color: colors.navy }}>The Holy Delay</h1>
          <p className="text-base md:text-xl opacity-70 mb-8 md:mb-12 font-medium tracking-wide max-w-2xl">With Pastor Sandy Edwards | Episode 1 | September 19th, 2025</p>
          
          <div className="mb-10 w-full flex justify-center no-print px-2">
            <div className="rounded-[1.8rem] md:rounded-[2.5rem] p-1 shadow-2xl overflow-hidden transition-transform hover:scale-[1.01] w-full max-w-[420px]" style={{ backgroundColor: colors.bronze }}>
              <div className="rounded-[1.6rem] md:rounded-[2.3rem] overflow-hidden bg-white">
                <iframe 
                  src="https://creators.spotify.com/pod/profile/thirstwithhunger/embed/episodes/The-Holy-Delay-e38eru0/a-ac5r9l0?color=b1764c" 
                  height="102px" 
                  width="100%" 
                  frameBorder="0" 
                  scrolling="no"
                  title="Podcast Player"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 no-print action-btns w-full px-4">
            <button onClick={handlePrint} className="flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bold transition-all border-2 shadow-sm bg-white hover:bg-stone-50 active:scale-95 text-sm md:text-base" style={{ borderColor: colors.navy, color: colors.navy }}>
              <Printer size={18} /> Save PDF
            </button>
            <button onClick={handleEmail} className="flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bold transition-all text-white shadow-lg hover:opacity-90 active:scale-95 text-sm md:text-base" style={{ backgroundColor: colors.navy }}>
              <Mail size={18} /> Email Notes
            </button>
            <button onClick={handleLinkOnly} className="flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bold transition-all border-2 border-opacity-30 bg-stone-50 active:scale-95 text-sm md:text-base" style={{ borderColor: colors.navy, color: colors.navy }}>
              {copyStatus ? <Check size={18} className="text-green-600" /> : <Share2 size={18} />} {copyStatus ? 'Copied!' : 'Share Guide'}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white bg-opacity-95 backdrop-blur-lg border-b border-[#1c344010] py-3 no-print">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex justify-start md:justify-center gap-2 md:gap-6 overflow-x-auto min-w-max pb-1 md:pb-0 w-full">
            {[
              { id: 'overview', label: 'Core Teachings', icon: BookOpen },
              { id: 'notes', label: 'Episode Notes', icon: Edit3 },
              { id: 'reflection', label: 'Heart Reflection', icon: MessageCircle },
              { id: 'action', label: 'Action Step', icon: Clock }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-xs md:text-sm font-bold tracking-tight whitespace-nowrap ${activeTab === tab.id ? 'shadow-md shadow-navy/10' : 'opacity-40 hover:opacity-100'}`}
                style={{ 
                  backgroundColor: activeTab === tab.id ? colors.navy : 'transparent',
                  color: activeTab === tab.id ? colors.white : colors.navy
                }}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-16">
        {activeTab === 'overview' && (
          <div className="tab-content space-y-10 md:space-y-16">
            <section className="bg-white p-8 md:p-20 rounded-[2rem] md:rounded-[3rem] shadow-2xl border-l-[10px] md:border-l-[15px]" style={{ borderColor: colors.bronze }}>
              <div className="flex items-center gap-3 mb-6 md:mb-10">
                <Heart style={{ color: colors.bronze }} size={24} className="md:w-10 md:h-10" fill={colors.bronze} fillOpacity={0.1} />
                <span className="uppercase font-black text-[10px] md:text-xs tracking-[0.3em] opacity-50">Key Scripture</span>
              </div>
              <blockquote className="text-2xl sm:text-3xl md:text-5xl font-semibold leading-tight italic mb-8 md:mb-12 tracking-tight">
                "But they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles; they shall run and not be weary; they shall walk and not faint."
              </blockquote>
              <div className="flex justify-end items-center gap-4">
                <div className="h-[2px] w-12 bg-[#b1764c] opacity-30"></div>
                <cite className="font-black text-sm md:text-2xl tracking-widest text-[#1c3440]">ISAIAH 40:31 (ESV)</cite>
              </div>
            </section>

            <section className="bg-white p-8 md:p-20 rounded-[2rem] md:rounded-[3rem] shadow-xl flex flex-col md:flex-row items-center gap-10 md:gap-16 border border-[#1c344005]">
               <div className="flex-1 text-center md:text-left">
                  <div className="mb-6">
                    <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-[#b1764c] mb-2">The Foundation</p>
                    <h4 className="text-4xl md:text-6xl font-extrabold italic text-[#1c3440]">qavah</h4>
                  </div>
                  <p className="text-2xl md:text-4xl leading-relaxed italic opacity-80 mb-0">
                    "To wait with tension, expectation, and being <span className="text-[#b1764c] font-bold">woven together</span> with God."
                  </p>
               </div>
               <div className="flex-1 w-full p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] bg-[#dfdad6] border border-[#1c344010] shadow-inner">
                  <p className="font-black uppercase tracking-widest text-[10px] mb-3 text-[#1c3440] opacity-60">Insight</p>
                  <p className="text-lg md:text-2xl font-medium leading-relaxed opacity-90">Delay isn't stagnant; it's God's process of becoming inseparable from the Vine.</p>
               </div>
            </section>

            <section className="bg-white p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-xl overflow-hidden no-print">
              <div className="text-center mb-10 md:mb-16">
                <h3 className="text-2xl md:text-4xl font-black mb-3 italic">Dimensions of Waiting</h3>
                <p className="text-sm md:text-lg opacity-60 max-w-xl mx-auto px-4">Click each season of delay below to explore its heart-meaning.</p>
              </div>

              <div className={`relative ${isMobile ? 'h-[360px]' : 'h-[520px]'} w-full flex items-center justify-center`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`${isMobile ? 'w-[200px] h-[200px]' : 'w-[360px] h-[360px]'} rounded-full border-2 border-dashed border-[#b1764c30] animate-[spin_60s_linear_infinite]`}></div>
                </div>
                <div className={`relative z-10 ${isMobile ? 'w-24 h-24' : 'w-40 h-40'} rounded-full flex flex-col items-center justify-center shadow-2xl text-center p-2 border-4 border-white`} style={{ backgroundColor: colors.navy, color: colors.white }}>
                  <span className="text-[8px] md:text-xs uppercase font-black opacity-60 leading-none mb-1">Hebrew</span>
                  <span className="text-lg md:text-3xl font-black italic leading-none">qavah</span>
                </div>
                {WAIT_TYPES.map((type, index) => {
                  const angle = (index * (360 / WAIT_TYPES.length)) * (Math.PI / 180);
                  const radius = isMobile ? 115 : 185;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  return (
                    <button key={type.id} onClick={() => setSelectedWaitType(type)} className={`absolute ${isMobile ? 'w-16 h-16 rounded-xl' : 'w-32 h-32 rounded-2xl'} flex items-center justify-center text-center transition-all duration-300 shadow-md group ${selectedWaitType?.id === type.id ? 'scale-110 z-20 shadow-xl' : 'hover:scale-105'}`} style={{ transform: `translate(${x}px, ${y}px)`, backgroundColor: selectedWaitType?.id === type.id ? colors.bronze : colors.white, color: selectedWaitType?.id === type.id ? colors.white : colors.navy, border: `1px solid ${colors.navy}10` }}>
                      <span className={`${isMobile ? 'text-[9px]' : 'text-xs md:text-sm'} font-black uppercase tracking-tighter leading-tight`}>{type.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 md:mt-12 min-h-[90px] p-6 md:p-10 rounded-2xl md:rounded-[2rem] border-2 border-dashed border-[#1c344010] bg-stone-50 flex items-start gap-4 md:gap-6">
                <Info className="flex-shrink-0 mt-1" style={{ color: colors.bronze }} size={24} />
                <div>
                  {selectedWaitType ? (
                    <>
                      <h4 className="font-black text-sm md:text-2xl uppercase tracking-wider mb-2" style={{ color: colors.bronze }}>{selectedWaitType.label}</h4>
                      <p className="text-base md:text-xl italic opacity-80 leading-relaxed">{selectedWaitType.description}</p>
                    </>
                  ) : (
                    <p className="text-base md:text-xl italic opacity-40">Choose a Kind of Waiting from the wheel above to reveal the heart-meaning...</p>
                  )}
                </div>
              </div>
            </section>

            <section className="bg-[#1c3440] text-white p-8 md:p-20 rounded-[2rem] md:rounded-[3rem] shadow-2xl">
              <h3 className="text-3xl md:text-5xl font-black mb-12 md:mb-20 flex items-center gap-4 italic underline decoration-[#b1764c] decoration-4 underline-offset-8">
                <Layers style={{ color: colors.bronze }} /> Main Takeaways
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
                {[
                  { n: "01", t: "Time belongs to God.", d: "Obedience belongs to you." },
                  { n: "02", t: "Waiting is not a pause—", d: "it is active preparation." },
                  { n: "03", t: "Capacity is built in delay:", d: "Faith, endurance, character, and authority." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 md:gap-8 items-start">
                    <span className="text-4xl md:text-6xl font-black" style={{ color: colors.bronze }}>{item.n}</span>
                    <p className="text-xl md:text-2xl font-medium pt-1 leading-snug">{item.t} <br/><span className="italic opacity-60 text-lg md:text-xl font-normal mt-2 block">{item.d}</span></p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="tab-content space-y-8">
            <div className="text-center mb-8 px-4">
              <h2 className="text-4xl md:text-6xl font-black italic mb-4">Episode Notes</h2>
              <p className="text-base md:text-xl opacity-60 max-w-xl mx-auto">Capture what the Spirit is speaking to you as you listen to the Holy Delay.</p>
            </div>
            <div className="bg-white p-1 rounded-[2.5rem] shadow-2xl">
              <textarea 
                value={reflections.episodeNotes}
                onChange={(e) => handleReflect('episodeNotes', e.target.value)}
                placeholder="Start typing your notes here..."
                className="w-full h-[60vh] p-8 md:p-12 rounded-[2.4rem] bg-stone-50 border-none focus:ring-4 focus:ring-[#b1764c]/20 focus:outline-none text-lg md:text-2xl leading-relaxed italic placeholder:opacity-30"
                style={{ color: colors.navy }}
              />
            </div>
          </div>
        )}

        {activeTab === 'reflection' && (
          <div className="tab-content space-y-10 md:space-y-16">
            <div className="text-center mb-8 px-4">
               <h2 className="text-4xl md:text-6xl font-black italic mb-4">Internal Work</h2>
               <p className="text-base md:text-xl opacity-60 max-w-xl mx-auto">Take a moment to reflect on your current posture before God.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-md space-y-4">
                 <p className="text-xl md:text-2xl font-bold italic leading-tight">Which type of waiting describes your season?</p>
                 <select value={reflections.waitingType} onChange={(e) => handleReflect('waitingType', e.target.value)} className="w-full p-4 rounded-2xl border-2 font-bold focus:outline-none transition-all text-base md:text-lg cursor-pointer" style={{ borderColor: colors.navy + '10', color: colors.navy }}>
                    <option value="">Select your season...</option>
                    {WAIT_TYPES.map(t => <option key={t.id} value={t.label}>{t.label}</option>)}
                 </select>
              </div>
              <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-md space-y-4">
                 <p className="text-xl md:text-2xl font-bold italic leading-tight">Have you mistaken delay for denial?</p>
                 <textarea value={reflections.delayVsDenial} onChange={(e) => handleReflect('delayVsDenial', e.target.value)} className="w-full h-32 p-4 rounded-2xl border-2 focus:outline-none resize-none text-base md:text-lg" style={{ borderColor: colors.navy + '10' }} placeholder="Reflect on your perspective shift..." />
              </div>
            </div>
            <div className="bg-white p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] shadow-lg space-y-8">
               <p className="text-2xl md:text-4xl font-black italic text-center">Building Capacity</p>
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {['Faith', 'Endurance', 'Character', 'Authority'].map(attr => (
                    <button key={attr} onClick={() => handleReflect('capacityBuilding', attr)} className={`p-6 rounded-2xl border-2 font-black uppercase tracking-widest text-xs md:text-sm transition-all ${reflections.capacityBuilding === attr ? 'shadow-inner' : 'shadow-sm hover:scale-105'}`} style={{ backgroundColor: reflections.capacityBuilding === attr ? colors.navy : colors.white, color: reflections.capacityBuilding === attr ? colors.white : colors.navy, borderColor: colors.navy + '10' }}>
                      {attr}
                    </button>
                  ))}
               </div>
               <textarea value={reflections.capacityDetails} onChange={(e) => handleReflect('capacityDetails', e.target.value)} className="w-full h-32 p-6 rounded-[2rem] bg-stone-50 border-2 focus:outline-none italic text-base md:text-lg" style={{ borderColor: colors.navy + '05' }} placeholder="Describe how He is stretching you in this area..." />
            </div>
            <div className="bg-[#1c3440] text-white p-10 md:p-20 rounded-[2.5rem] md:rounded-[4rem] text-center shadow-2xl relative overflow-hidden">
               <span className="uppercase font-black text-xs md:text-sm tracking-[0.4em] text-[#b1764c] block mb-8">Deep Personal Reflection</span>
               <p className="text-2xl md:text-4xl font-bold italic mb-10 md:mb-16 leading-tight max-w-3xl mx-auto">What is harder for you: obeying while waiting, or trusting God with timing?</p>
               <div className="flex flex-col sm:flex-row justify-center gap-6 px-4">
                  {['Obeying While Waiting', 'Trusting His Timing'].map(choice => (
                    <button key={choice} onClick={() => handleReflect('hardestPart', choice)} className={`px-8 md:px-12 py-4 md:py-6 rounded-full font-black text-base md:text-xl transition-all ${reflections.hardestPart === choice ? 'scale-110 shadow-2xl border-4' : 'opacity-40 hover:opacity-100'}`} style={{ backgroundColor: colors.bronze, color: colors.white, borderColor: colors.white + '20' }}>
                      {choice}
                    </button>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'action' && (
          <div className="tab-content space-y-10 md:space-y-16">
            <section className="bg-white p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] shadow-xl border-t-8 md:border-t-[12px]" style={{ borderColor: colors.bronze }}>
               <div className="mb-10 md:mb-16">
                 <h3 className="text-3xl md:text-5xl font-black mb-4 italic flex items-center gap-4 leading-tight">
                    <Calendar style={{ color: colors.bronze }} /> The Timing Audit
                 </h3>
                 <p className="text-lg md:text-2xl opacity-70 font-medium text-balance">We live in a culture of instant gratification. Read these truths to realign with God's truth.</p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-12">
                  {SCRIPTURE_AUDIT.map((item, i) => (
                    <React.Fragment key={i}>
                      <button 
                        onClick={() => setSelectedVerse(selectedVerse === i ? null : i)} 
                        className={`flex items-center justify-between p-6 md:p-10 rounded-2xl md:rounded-[2rem] border-2 transition-all text-left group ${selectedVerse === i ? 'shadow-inner scale-[0.98]' : 'hover:border-bronze shadow-sm'}`} 
                        style={{ backgroundColor: selectedVerse === i ? colors.navy : 'white', borderColor: selectedVerse === i ? colors.navy : colors.navy + '10' }}
                      >
                         <div className="flex flex-col">
                            <p className={`font-black text-xl md:text-2xl ${selectedVerse === i ? 'text-white' : 'text-[#1c3440]'}`}>{item.ref}</p>
                            <p className={`text-[10px] md:text-xs uppercase tracking-widest font-bold mt-1 ${selectedVerse === i ? 'text-[#b1764c]' : 'opacity-40'}`}>{item.theme}</p>
                         </div>
                         <div className={`p-2 rounded-full transition-all ${selectedVerse === i ? 'bg-[#b1764c] rotate-180' : 'bg-stone-50 group-hover:bg-[#dfdad6]'}`}>
                            {selectedVerse === i ? <ChevronDown size={20} color="white" /> : <ChevronRight style={{ color: colors.bronze }} size={20} />}
                         </div>
                      </button>

                      {selectedVerse === i && (
                        <div className="tab-content md:col-span-2 p-8 md:p-12 rounded-[2rem] border-2 border-[#b1764c] bg-stone-50 shadow-inner relative mt-[-1rem] md:mt-[-2rem] mb-4">
                           <button onClick={() => setSelectedVerse(null)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-200 transition-colors">
                             <X size={20} style={{ color: colors.navy }} />
                           </button>
                           <div className="w-10 h-1 bg-bronze mb-4"></div>
                           <p className="text-xl md:text-3xl font-medium leading-relaxed italic tracking-tight" style={{ color: colors.navy }}>
                             "{item.text}"
                           </p>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
               </div>

               <div className="mt-8 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-[#dfdad6]/30 border-2 border-dashed border-[#1c344010]">
                  <p className="text-xl md:text-2xl font-black mb-6 italic">Reflect: What do these verses collectively teach you about God's timing?</p>
                  <textarea value={reflections.timingLesson} onChange={(e) => handleReflect('timingLesson', e.target.value)} className="w-full h-40 bg-transparent focus:outline-none italic opacity-80 text-lg md:text-xl leading-relaxed" placeholder="Enter your insights here..." />
               </div>
            </section>

            <section className="bg-[#1c3440] text-white p-10 md:p-20 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-[-50px] right-[-50px] w-80 h-80 rounded-full bg-[#b1764c] opacity-10"></div>
               <div className="relative z-10">
                  <span className="uppercase font-black text-xs md:text-sm tracking-[0.5em] text-[#b1764c] block mb-6">Execution</span>
                  <h3 className="text-4xl md:text-6xl font-extrabold italic mb-10 md:mb-16 tracking-tight">This Upcoming Week</h3>
                  <div className="space-y-12 md:space-y-20 max-w-3xl">
                     <div className="space-y-6">
                        <label className="text-sm md:text-lg font-black uppercase tracking-widest opacity-60 block">1. One thing I've been waiting on:</label>
                        <input type="text" className="w-full bg-white bg-opacity-10 border-b-4 border-[#b1764c] p-4 text-xl md:text-3xl focus:outline-none transition-all placeholder:opacity-30 rounded-t-xl" placeholder="Name your petition..." value={reflections.specificWaiting} onChange={(e) => handleReflect('specificWaiting', e.target.value)} />
                     </div>
                     <div className="space-y-8">
                        <label className="text-sm md:text-lg font-black uppercase tracking-widest opacity-60 block">2. How I will stay obedient in the wait:</label>
                        <div className="flex flex-wrap gap-3 md:gap-4">
                           {['Prayer', 'Serving', 'Worship', 'Faithfulness'].map(action => (
                             <button key={action} onClick={() => handleReflect('obediencePlan', action)} className={`px-6 md:px-10 py-3 md:py-4 rounded-full border-2 font-bold text-sm md:text-lg transition-all ${reflections.obediencePlan === action ? 'bg-white text-[#1c3440] border-white scale-105' : 'border-white border-opacity-20 hover:border-opacity-100'}`}>
                                {action}
                             </button>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;