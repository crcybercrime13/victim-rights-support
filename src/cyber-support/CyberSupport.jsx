import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, ArrowLeft, ChevronRight, Home as HomeIcon, CheckCircle, Info, AlertCircle, ArrowUpRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

// --- DATA ---
const cardData = [
  {
    id: 1,
    title: "Right of Cybercrime Victims",
    description: "Know your fundamental rights as a cybercrime victim and ways to seek justice.",
    icon: "ShieldCheck",
    content: "As a victim of cybercrime, you have fundamental rights including the right to report, the right to privacy, and the right to seek legal remedies. This section guides you through the process of asserting these rights and navigating the legal system to ensure justice is served."
  },
  {
    id: 2,
    title: "Victim Assistance & Protection",
    description: "Dedicated support to protect and assist cybercrime victims.",
    icon: "UserCheck",
    content: "We provide comprehensive assistance to ensure your safety and well-being after a cyber incident. Our protection services include identity monitoring, emergency contact protocols, and immediate guidance on securing your digital life."
  },
  {
    id: 3,
    title: "Cybercrime Victim Rights & Relief",
    description: "Legal relief and rights available for cybercrime victims.",
    icon: "Scale",
    content: "Explore the various legal relief options available to you. From restitution to compensation funds, we help you understand what you are entitled to and how to apply for financial and emotional relief following a digital crime."
  },
  {
    id: 4,
    title: "Digital Crime Victim Help Desk",
    description: "24/7 help desk for immediate cybercrime victim support.",
    icon: "Headphones",
    content: "Our help desk is staffed around the clock with experts ready to assist you. Whether you've just discovered a breach or need ongoing support, we are here to provide immediate technical and emotional guidance."
  },
  {
    id: 5,
    title: "Support Services for Victims",
    description: "Access multiple support services specially for digital crime victims.",
    icon: "Handshake",
    content: "We offer a suite of services tailored to the unique needs of cybercrime victims. This includes technical recovery, legal referrals, and specialized support groups to help you move forward with confidence."
  },
  {
    id: 6,
    title: "Help & Justice for Victims",
    description: "Ensuring fair justice and assistance for cybercrime victims.",
    icon: "Gavel",
    content: "Our mission is to ensure that every victim has access to a fair legal process. We work closely with law enforcement and legal experts to advocate for your case and ensure the perpetrators are held accountable."
  },
  {
    id: 7,
    title: "Empowering Cybercrime Victims",
    description: "Empower victims with resources and guidance.",
    icon: "Zap",
    content: "Empowerment comes from knowledge and support. We provide the tools and resources you need to regain control over your digital presence and become an advocate for your own safety and rights."
  },
  {
    id: 8,
    title: "Digital Victim Support & Protection",
    description: "Specialized digital protection services for victims.",
    icon: "Fingerprint",
    content: "Protect your digital identity with our specialized services. We help victims secure their accounts, monitor for further unauthorized activity, and implement advanced security measures to prevent future attacks."
  },
  {
    id: 9,
    title: "Victim Protection & Legal Aid",
    description: "Legal aid and protective measures for digital crime victims.",
    icon: "Briefcase",
    content: "Access free or low-cost legal aid through our network of partner organizations. We provide the legal representation and protective orders necessary to safeguard you from further harassment or exploitation."
  },
  {
    id: 10,
    title: "Online Harassment Help & Rights",
    description: "Support for victims of online harassment with legal awareness.",
    icon: "MessageSquare",
    content: "Online harassment can be devastating. We offer specialized support to help you document evidence, report abusers to platforms, and understand the legal actions you can take to stop the harassment."
  },
  {
    id: 11,
    title: "Cyber Justice for Victims",
    description: "Fast and effective justice delivery for cybercrime victims.",
    icon: "Hammer",
    content: "We advocate for streamlined judicial processes for cybercrimes. Our goal is to ensure that victims receive justice quickly and effectively, minimizing the long-term impact of the crime."
  },
  {
    id: 12,
    title: "Cybercrime Victim Advocacy",
    description: "Advocating for victim rights and fair digital practices.",
    icon: "Users",
    content: "We are your voice in the digital world. Our advocacy team works with policymakers and tech companies to improve victim support systems and promote safer online environments for everyone."
  },
  {
    id: 13,
    title: "Online Safety & Victim Help",
    description: "Safety guidance and immediate help for online crime victims.",
    icon: "Lock",
    content: "Immediate steps to take when you've been targeted online. Our safety guidance helps you secure your devices, change compromised passwords, and prevent the spread of sensitive information."
  },
  {
    id: 14,
    title: "Justice & Healing for Victims",
    description: "Holistic approach towards victim healing and justice.",
    icon: "Heart",
    content: "Justice is only part of the journey. We provide resources for emotional healing, including trauma-informed support and community networks that understand the unique challenges of cybercrime."
  },
  {
    id: 15,
    title: "Restoring Dignity to Cyber Victims",
    description: "Helping victims regain dignity and digital identity.",
    icon: "Sun",
    content: "Cybercrimes often target a person's dignity. We help you rebuild your online reputation, restore your digital identity, and regain the confidence to participate fully in the digital world."
  },
  {
    id: 16,
    title: "Digital Justice Support Services",
    description: "Comprehensive support for digital justice initiatives.",
    icon: "Database",
    content: "We support initiatives that bring transparency and accountability to digital spaces. Our services help victims engage with these initiatives to seek broad justice and systemic change."
  },
  {
    id: 17,
    title: "Victim Outreach & Legal Support",
    description: "Community-driven legal support and victim outreach.",
    icon: "Globe",
    content: "Our outreach programs connect victims with local resources and legal experts. We believe in the power of community to support and protect those affected by digital crimes."
  },
  {
    id: 18,
    title: "Psychological Counselling for Cyber Victims",
    description: "Mental health support for victims of online abuse.",
    icon: "Brain",
    content: "The psychological impact of cybercrime can be profound. We offer access to professional counselors who specialize in digital trauma, online harassment, and the emotional toll of identity theft."
  },
  {
    id: 19,
    title: "24/7 Victim Helpline & Chat Support",
    description: "Always-on victim support through call and chat services.",
    icon: "PhoneCall",
    content: "Reach out to us anytime, anywhere. Our 24/7 helpline and chat services provide a safe space to report incidents, seek advice, and receive immediate support from trained professionals."
  },
  {
    id: 20,
    title: "Women & Child Cyber Safety Support",
    description: "Special support for women and children against digital crimes.",
    icon: "Baby",
    content: "Tailored protection for the most vulnerable. We provide specialized resources and legal aid for women and children facing online exploitation, cyberbullying, or predatory behavior."
  },
  {
    id: 21,
    title: "Legal Guidance for Digital Crime Victims",
    description: "Get expert legal guidance on handling digital crimes.",
    icon: "FileText",
    content: "Navigate the complex landscape of digital law with expert guidance. We help you understand local and international regulations, how to file reports, and what to expect during legal proceedings."
  },
  {
    id: 22,
    title: "Data Privacy & Protection Support",
    description: "Protecting and restoring compromised digital data.",
    icon: "EyeOff",
    content: "Your data is your life. We assist in recovering lost data, securing compromised accounts, and implementing robust privacy settings to ensure your personal information stays private."
  },
  {
    id: 23,
    title: "Social Media Misuse Victim Aid",
    description: "Help for social media misuse and impersonation victims.",
    icon: "Share2",
    content: "If your social media has been hacked or misused, we can help. Our team assists in account recovery, reporting impersonation profiles, and mitigating the damage caused by malicious posts."
  },
  {
    id: 24,
    title: "Phishing & Online Scam Victim Support",
    description: "Immediate assistance for phishing and scam victims.",
    icon: "AlertTriangle",
    content: "Fell for a scam? Don't panic. We provide a checklist of immediate actions to secure your finances, report the fraud to relevant authorities, and learn how to spot future phishing attempts."
  },
  {
    id: 25,
    title: "Cyber Extortion & Blackmail Response Team",
    description: "Response team for cyber extortion and blackmail cases.",
    icon: "ShieldAlert",
    content: "Our specialized response team handles sensitive cases of extortion and blackmail. We provide tactical advice on how to communicate (or not) with attackers and involve law enforcement securely."
  },
  {
    id: 26,
    title: "Digital Forensics Assistance for Victims",
    description: "Forensic support to analyze and solve digital crimes.",
    icon: "Search",
    content: "Uncover the digital trail. We offer forensic assistance to help collect and preserve evidence that is crucial for legal cases and identifying the source of a cyberattack."
  },
  {
    id: 27,
    title: "Educational Resources for Victim Rights",
    description: "Learn your digital rights and how to protect them.",
    icon: "BookOpen",
    content: "Knowledge is your best defense. Our educational portal provides articles, webinars, and guides to help you stay informed about evolving cyber threats and your rights as a digital citizen."
  }
];

// --- INTERNAL COMPONENTS ---

const Hero = () => {
  return (
    <section className="relative pt-20 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold mb-6 border border-blue-100 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trusted NGO & Government Support Network</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight mb-6 leading-[1.1]">
           <span className="gradient-text"> Victim Rights & Support</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto px-4">
            Empowering survivors with professional legal aid, psychological support, and immediate response tools. Your digital safety is our ultimate priority.
          </p>
        </div>
      </div>
    </section>
  );
};

const InfoCard = ({ card }) => {
  const IconComponent = LucideIcons[card.icon] || LucideIcons.Shield;

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full relative overflow-hidden">
      <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4 inline-flex p-3 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm w-fit">
          <IconComponent className="w-6 h-6" />
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
          {card.title}
        </h3>
        
        <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">
          {card.description}
        </p>
        
        <Link 
          to={`/details/${card.id}`}
          className="inline-flex items-center text-sm text-blue-600 font-bold hover:text-blue-700 group/btn"
        >
          <span className="relative">
            Learn More
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover/btn:w-full transition-all duration-300"></span>
          </span>
          <ArrowUpRight className="ml-1.5 w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

// --- EXPORTED PAGES ---

export const Home = () => {
  return (
    <div className="bg-white min-h-screen">
      <Hero />
      
      <section id="cards-grid" className="py-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Support Categories</h2>
            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
              Select a category to find specialized assistance, legal rights information, and recovery resources.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cardData.map((card) => (
              <InfoCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl md:rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full -ml-48 -mb-48 blur-3xl"></div>
            
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 relative z-10">
              Need Immediate Assistance?
            </h2>
            <p className="text-blue-100 text-base md:text-lg mb-8 max-w-2xl mx-auto relative z-10">
              Our 24/7 emergency response team is standing by to help you secure your digital presence and begin the healing process.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-base hover:bg-blue-50 transition-all shadow-xl">
                Contact Hotline
              </button>
              <button className="bg-transparent text-white border-2 border-white/30 px-8 py-3 rounded-xl font-bold text-base hover:bg-white/10 transition-all">
                Live Chat Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const card = cardData.find((c) => c.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!card) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Content Not Found</h1>
        <p className="text-gray-600 mb-8">The support category you're looking for doesn't exist.</p>
        <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Back to Home</Link>
      </div>
    );
  }

  const IconComponent = LucideIcons[card.icon] || LucideIcons.Shield;

  return (
    <div className="bg-white min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center space-x-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 flex items-center">
            <HomeIcon className="w-3.5 h-3.5 mr-1.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-blue-600">{card.title}</span>
        </nav>

        <button 
          onClick={() => navigate(-1)}
          className="group inline-flex items-center text-sm text-gray-600 hover:text-blue-600 font-bold mb-8 transition-colors"
        >
          <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center mr-3 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </div>
          Back to Services
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="inline-flex p-4 rounded-2xl bg-blue-50 text-blue-600 mb-6 shadow-sm">
              <IconComponent className="w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {card.title}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-100">
              {card.description}
            </p>

            <div className="prose prose-blue max-w-none text-gray-700">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Overview</h3>
              <p className="mb-8 text-base md:text-lg leading-relaxed">
                {card.content}
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">What You Can Expect</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Immediate technical assessment",
                  "Step-by-step legal guidance",
                  "Emotional and psychological support",
                  "Direct connection to law enforcement"
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="font-semibold text-gray-800 text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-xl mb-8">
                <div className="flex items-center mb-3">
                  <Info className="w-5 h-5 text-blue-600 mr-2" />
                  <h4 className="font-bold text-blue-900 text-lg">Confidentiality Guaranteed</h4>
                </div>
                <p className="text-blue-800 text-sm md:text-base leading-relaxed">
                  All communications and reports submitted through this portal are encrypted and handled with the highest level of privacy. We do not share your information without your explicit consent.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xl shadow-blue-50">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                  Emergency Actions
                </h4>
                <div className="space-y-3">
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-red-100 text-base">
                    Report Now
                  </button>
                  <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-gray-200 text-base">
                    Download Toolkit
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Need more help?</h4>
                <p className="text-sm text-gray-600 mb-6">
                  Our specialists are available for a private consultation.
                </p>
                <Link to="/details/19" className="text-blue-600 text-sm font-bold hover:underline inline-flex items-center">
                  Go to Chat Support <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
