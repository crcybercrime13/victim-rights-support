import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Home as HomeIcon,
  CheckCircle,
  Info,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';

import * as LucideIcons from 'lucide-react';

// ==============================
// DATA
// ==============================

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

// ==============================
// HERO SECTION
// ==============================



const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 pt-8 pb-5 lg:pt-10 lg:pb-6 min-h-[58vh] flex items-start">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
          alt="Cyber Security"
          className="w-full h-full object-cover opacity-[0.12]"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-blue-950/90 to-indigo-950/95"></div>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute top-1/2 left-1/2 w-56 h-56 bg-purple-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      </div>

      {/* Grid Effect */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* Upper Alignment */}
        <div className="text-center max-w-3xl mx-auto pt-2 sm:pt-4">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-3 py-1.5 rounded-full text-white text-[11px] font-semibold shadow-xl mb-3 animate-bounce">

            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />

            Trusted NGO & Government Support Network

          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-3">

            <span className="block text-white opacity-0 animate-[fadeInUp_1s_ease_forwards] tracking-wide">
              Victim Rights
            </span>

            <span className="relative inline-block opacity-0 animate-[zoomGlow_1.5s_ease_forwards]">

              <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(59,130,246,0.7)]">
                & Support
              </span>

              {/* Animated Glow */}
              <span className="absolute inset-0 blur-2xl bg-cyan-400/20 animate-pulse rounded-full"></span>

            </span>

          </h1>

          {/* Description */}
          <p className="text-sm md:text-base text-blue-100/90 leading-relaxed max-w-xl mx-auto mb-4 opacity-0 animate-[fadeIn_2s_ease_forwards]">

            Empowering survivors with professional legal aid, psychological support,
            and immediate response tools. Your digital safety is our ultimate priority.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-3 opacity-0 animate-[fadeIn_2.5s_ease_forwards]">

            <button className="bg-white text-slate-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-xl">
              Get Immediate Help
            </button>

            <button className="border border-white/20 bg-white/10 backdrop-blur-xl text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
              Explore Services
            </button>

          </div>
        </div>
      </div>

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(40px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }

          100% {
            opacity: 1;
          }
        }

        @keyframes zoomGlow {
          0% {
            opacity: 0;
            transform: scale(0.7);
            filter: blur(10px);
          }

          60% {
            opacity: 1;
            transform: scale(1.08);
            filter: blur(0px);
          }

          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0px);
          }
        }
      `}</style>
    </section>
  );
};




// ==============================
// CARD
// ==============================



const InfoCard = ({ card, index }) => {

  const IconComponent = LucideIcons[card.icon] || LucideIcons.Shield;

  return (
    <div
      className="group relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-4 sm:p-5 overflow-hidden hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 shadow-md hover:shadow-2xl hover:shadow-blue-100 h-full opacity-0 animate-[cardEntrance_1s_cubic-bezier(0.22,1,0.36,1)_forwards]"
      style={{
  animationDelay: `${index * 0.12}s`,
}}
    >

      {/* Animated Glow Background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50"></div>

      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-200 transition-all duration-500"></div>

      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

      {/* Floating Light */}
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-cyan-300/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-150"></div>

      <div className="relative z-10 flex flex-col items-center text-center h-full">

        {/* Icon */}
        <div className="relative mb-4">

          {/* Pulse Ring */}
          <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 scale-75 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-ping"></div>

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-blue-700 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-md">

            <IconComponent className="w-6 h-6 group-hover:animate-bounce" />

          </div>
        </div>

        {/* Title */}
        <h3 className="text-[15px] md:text-base font-extrabold text-gray-900 leading-snug mb-2 group-hover:text-blue-700 transition-all duration-300">
          {card.title}
        </h3>

        {/* Description */}
        <p className="text-xs md:text-sm text-gray-500 leading-relaxed mb-5 flex-grow group-hover:text-gray-600 transition-colors duration-300">
          {card.description}
        </p>


        {/* Button */}
        
        <Link
          to={`/details/${card.id}`}
          className="inline-flex items-center justify-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 transition-all duration-300 group/link"
        >
          <span className="relative">
            Learn More

            <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover/link:w-full"></span>
          </span>

          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </Link>
      </div>
      

      {/* Animation */}
   

   
   <style jsx>{`
  @keyframes cardEntrance {

    0% {
      opacity: 0;
      transform:
        perspective(1400px)
        rotateX(18deg)
        rotateY(-8deg)
        translateY(80px)
        scale(0.88);
    }

    40% {
      opacity: 0.7;
      transform:
        perspective(1400px)
        rotateX(-6deg)
        rotateY(4deg)
        translateY(-14px)
        scale(1.03);
    }

    65% {
      opacity: 1;
      transform:
        perspective(1400px)
        rotateX(3deg)
        rotateY(-2deg)
        translateY(6px)
        scale(0.99);
    }

    85% {
      transform:
        perspective(1400px)
        rotateX(-1deg)
        rotateY(1deg)
        translateY(-2px)
        scale(1.01);
    }

    100% {
      opacity: 1;
      transform:
        perspective(1400px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
        scale(1);
    }
  }
`}</style>
    </div>
  );
}

// ==============================
// HOME PAGE
// ==============================

export const Home = () => {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-blue-50 min-h-screen">

      <Hero />

      {/* Reduced Gap */}
      <section id="cards-grid" className="py-10 sm:py-12">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold mb-4">
              Professional Assistance Categories
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              Support Categories
            </h2>

            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Select a category to find specialized assistance,
              legal rights information, and recovery resources.
            </p>
          </div>

          
          {/* Smaller Responsive Cards */}
<div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">

            {cardData.map((card) => (
              <InfoCard key={card.id} card={card} />
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}



<section className="py-10">

  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 p-6 md:p-10 shadow-2xl">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]"></div>

      <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center">

        <h2 className="text-2xl md:text-4xl font-black text-white mb-3">
          Need Immediate Assistance?
        </h2>

        <p className="text-blue-100 text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
          Our 24/7 emergency response team is standing by to help you secure your digital presence and begin the healing process.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">

          <button className="bg-white text-blue-700 px-6 py-2.5 rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl text-sm">
            Contact Hotline
          </button>

          <button className="border border-white/30 bg-white/10 backdrop-blur-xl text-white px-6 py-2.5 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 text-sm">
            Live Chat Support
          </button>

        </div>
      </div>
    </div>
  </div>
</section>
</div>
  );
}
      



// ==============================
// DETAILS PAGE
// ==============================

export const Details = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const card = cardData.find((c) => c.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!card) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Content Not Found
        </h1>

        <p className="text-gray-600 mb-8">
          The support category you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const IconComponent = LucideIcons[card.icon] || LucideIcons.Shield;

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-blue-50 min-h-screen pt-20 pb-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

        <nav className="flex items-center space-x-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 flex items-center">
            <HomeIcon className="w-3.5 h-3.5 mr-1.5" />
            Home
          </Link>

          <ChevronRight className="w-3.5 h-3.5" />

          <span className="text-blue-600">
            {card.title}
          </span>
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

          {/* LEFT */}

          <div className="lg:col-span-8">

            <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-700 mb-6 shadow-sm">
              <IconComponent className="w-10 h-10" />
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {card.title}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-200">
              {card.description}
            </p>

            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 md:p-10">

              <h3 className="text-2xl font-black text-gray-900 mb-5">
                Overview
              </h3>

              <p className="mb-10 text-base md:text-lg leading-relaxed text-gray-700">
                {card.content}
              </p>

              <h3 className="text-2xl font-black text-gray-900 mb-5">
                What You Can Expect
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">

                {[
                  "Immediate technical assessment",
                  "Step-by-step legal guidance",
                  "Emotional and psychological support",
                  "Direct connection to law enforcement"
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start space-x-3 p-5 rounded-2xl border border-gray-200 bg-slate-50 hover:bg-blue-50 transition-all duration-300"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />

                    <span className="font-semibold text-gray-800 text-sm md:text-base">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

              <div className="bg-blue-50 border border-blue-200 p-6 rounded-2xl">

                <div className="flex items-center mb-3">

                  <Info className="w-5 h-5 text-blue-600 mr-2" />

                  <h4 className="font-black text-blue-900 text-lg">
                    Confidentiality Guaranteed
                  </h4>

                </div>

                <p className="text-blue-800 text-sm md:text-base leading-relaxed">
                  All communications and reports submitted through this portal are encrypted and handled with the highest level of privacy. We do not share your information without your explicit consent.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="lg:col-span-4">

            <div className="sticky top-24 space-y-6">

              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xl">

                <h4 className="text-lg font-black text-gray-900 mb-5 flex items-center">

                  <AlertCircle className="w-5 h-5 text-red-500 mr-2" />

                  Emergency Actions
                </h4>

                <div className="space-y-3">

                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg">
                    Report Now
                  </button>

                  <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-bold transition-all shadow-lg">
                    Download Toolkit
                  </button>

                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-2xl">

                <h4 className="text-xl font-black mb-3">
                  Need more help?
                </h4>

                <p className="text-sm text-blue-100 mb-5 leading-relaxed">
                  Our specialists are available for a private consultation.
                </p>

                <Link
                  to="/details/19"
                  className="inline-flex items-center text-sm font-bold hover:underline"
                >
                  Go to Chat Support

                  <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};