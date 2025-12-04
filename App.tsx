import React, { useState } from 'react';
import { Menu, X, Search, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Sun, Cloud, CloudRain } from 'lucide-react';
import { NEWS_DATA, CATEGORIES, WEATHER_DATA, BREAKING_NEWS } from './data/newsData';
import { NewsCard } from './components/NewsCard';
import { HeroSection } from './components/HeroSection';
import { SectionHeader } from './components/SectionHeader';
import { ContactForm } from './components/ContactForm';
import { PhotoGallery } from './components/PhotoGallery';

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const currentDate = new Date().toLocaleDateString('ta-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f4f4f4]">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        {/* Top Bar */}
        <div className="bg-[#cc0000] text-white text-xs py-1 px-4">
          <div className="container mx-auto flex justify-between items-center">
            <span>{currentDate}</span>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-200">Facebook</a>
              <a href="#" className="hover:text-gray-200">Twitter</a>
              <a href="#" className="hover:text-gray-200">Youtube</a>
            </div>
          </div>
        </div>

        {/* Main Header Content */}
        <div className="container mx-auto px-4 py-4 flex justify-between items-center border-b border-gray-100">
          {/* Logo */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#cc0000] tracking-tighter font-serif">
              அமேஸ் டைம்ஸ்
            </h1>
            <span className="text-sm md:text-base font-medium text-gray-600 tracking-wide mt-1">
              Amazetimes <span className="text-xs text-gray-400">| உண்மை செய்திகள், உடனுக்குடன்</span>
            </span>
          </div>

          {/* Advertisement / Banner Space (Hidden on Mobile) */}
          <div className="hidden lg:block w-1/2 h-16 bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 text-sm">
            விளம்பரம் (728x90)
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button onClick={toggleMobileMenu} className="text-gray-700 hover:text-[#cc0000]">
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:block bg-white border-b-2 border-[#cc0000]">
          <div className="container mx-auto px-4">
            <nav className="flex space-x-8 font-bold text-gray-800 py-3 text-sm tracking-wide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  className="hover:text-[#cc0000] transition-colors uppercase"
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-2">
            <nav className="flex flex-col">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  className="px-4 py-3 text-left hover:bg-gray-50 hover:text-[#cc0000] font-semibold border-b border-gray-100 last:border-none"
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Breaking News Ticker */}
      <div className="bg-black text-white py-2 overflow-hidden flex items-center border-b-4 border-yellow-500">
        <div className="bg-[#cc0000] px-4 py-1 font-bold text-sm whitespace-nowrap z-10 shadow-md flex items-center gap-2">
          <span className="animate-pulse">🔴</span> முக்கியச் செய்திகள்
        </div>
        <div className="ticker-wrap flex-1 ml-4">
          <div className="ticker text-sm font-medium text-yellow-400">
            {BREAKING_NEWS.join(" ••• ")}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Hero / Top Stories */}
            <section id="home">
               <HeroSection news={NEWS_DATA.hero} />
            </section>

            {/* Latest News Grid */}
            <section id="latest">
              <SectionHeader title="தலைப்புச் செய்திகள்" color="red" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {NEWS_DATA.latest.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))}
              </div>
            </section>

            {/* Politics */}
            <section id="politics">
              <SectionHeader title="அரசியல் களம்" color="blue" />
              <div className="flex flex-col space-y-4 mt-4 bg-white p-4 rounded-lg border border-gray-200">
                {NEWS_DATA.politics.map((news) => (
                  <NewsCard key={news.id} news={news} layout="horizontal" />
                ))}
              </div>
            </section>

             {/* District News (New Section) */}
             <section id="districts">
              <SectionHeader title="மாவட்ட செய்திகள்" color="teal" />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                {NEWS_DATA.districts?.map((news) => (
                   <NewsCard key={news.id} news={news} compact />
                ))}
              </div>
            </section>

            {/* Spiritual & Business Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Spiritual */}
                <section id="spiritual">
                  <SectionHeader title="ஆன்மீகம் & ஜோதிடம்" color="purple" />
                  <div className="flex flex-col space-y-4 mt-4">
                    {NEWS_DATA.spiritual?.map((news) => (
                      <NewsCard key={news.id} news={news} compact layout='horizontal' />
                    ))}
                  </div>
                </section>

                {/* Business */}
                <section id="business">
                  <SectionHeader title="வணிகம்" color="green" />
                  <div className="flex flex-col space-y-4 mt-4">
                    {NEWS_DATA.business.map((news) => (
                      <NewsCard key={news.id} news={news} compact layout='horizontal' />
                    ))}
                  </div>
                </section>
            </div>

             {/* Sports */}
             <section id="sports">
              <SectionHeader title="விளையாட்டு" color="orange" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {NEWS_DATA.sports.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))}
              </div>
            </section>

             {/* Cinema */}
             <section id="cinema">
              <SectionHeader title="சினிமா & பொழுதுபோக்கு" color="pink" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                {NEWS_DATA.cinema.map((news) => (
                  <NewsCard key={news.id} news={news} compact />
                ))}
              </div>
            </section>

             {/* Photos */}
             <section id="photos">
              <SectionHeader title="புகைப்படங்கள்" color="gray" />
              <PhotoGallery />
            </section>

             {/* Contact */}
             <section id="contact">
              <SectionHeader title="தொடர்பு கொள்ள" color="teal" />
              <div className="mt-4">
                <ContactForm />
              </div>
            </section>

          </div>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Weather Widget */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-6 text-white shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b border-blue-400 pb-2">
                <Cloud size={20} /> இன்றைய வானிலை
              </h3>
              <div className="space-y-4">
                {WEATHER_DATA.map((city, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-blue-600/30 p-2 rounded hover:bg-blue-600/50 transition">
                    <span className="font-medium text-lg">{city.city}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">{city.temp}</span>
                      {city.condition === 'Sunny' ? <Sun size={20} className="text-yellow-300" /> : <CloudRain size={20} className="text-gray-200" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending News (Dinamalar Style Box) */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#cc0000] text-white p-3 rounded-t-lg">
                <h3 className="font-bold text-lg">
                  டிரெண்டிங் செய்திகள்
                </h3>
              </div>
              <ul className="divide-y divide-gray-100">
                {NEWS_DATA.trending.map((news, idx) => (
                  <li key={news.id} className="group cursor-pointer p-4 hover:bg-red-50 transition-colors flex gap-3">
                    <span className="text-4xl font-bold text-gray-200 group-hover:text-red-200">{idx + 1}</span>
                    <h4 className="text-gray-800 font-medium group-hover:text-[#cc0000] leading-snug self-center">
                      {news.headline}
                    </h4>
                  </li>
                ))}
              </ul>
            </div>

             {/* Most Read */}
             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="font-bold text-xl text-gray-800 border-l-4 border-yellow-500 pl-3 mb-4">
                அதிகம் வாசிக்கப்பட்டது
              </h3>
              <div className="flex flex-col gap-4">
                {NEWS_DATA.latest.slice(0, 3).map((news) => (
                  <div key={news.id} className="flex gap-3 items-start group cursor-pointer border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                     <img src={news.image} alt={news.headline} className="w-20 h-20 object-cover rounded-md flex-shrink-0" />
                     <h4 className="text-sm font-medium text-gray-800 group-hover:text-[#cc0000] line-clamp-3">
                       {news.headline}
                     </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar Ad */}
            <div className="bg-gray-200 h-[600px] w-full rounded-lg flex items-center justify-center text-gray-500 text-sm sticky top-24">
              விளம்பரம் (300x600)
            </div>

          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-gray-400 py-12 border-t-4 border-[#cc0000]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
            {/* Brand Info */}
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-4 tracking-tighter">அமேஸ் டைம்ஸ்</h2>
              <p className="text-sm leading-relaxed mb-6">
                உண்மை செய்திகள், உடனுக்குடன். அரசியல், விளையாட்டு, சினிமா மற்றும் உலக நிகழ்வுகளை உங்கள் விரல் நுனியில் கொண்டு வரும் நம்பகமான செய்தி தளம். 
                <br/><br/>
                எங்கள் நோக்கம் நடுநிலையான செய்திகளை மக்களிடம் கொண்டு சேர்ப்பதே.
              </p>
              <div className="flex space-x-4">
                <div className="bg-gray-800 p-2 rounded-full hover:bg-[#1877F2] hover:text-white cursor-pointer transition"><Facebook size={20} /></div>
                <div className="bg-gray-800 p-2 rounded-full hover:bg-[#1DA1F2] hover:text-white cursor-pointer transition"><Twitter size={20} /></div>
                <div className="bg-gray-800 p-2 rounded-full hover:bg-[#E4405F] hover:text-white cursor-pointer transition"><Instagram size={20} /></div>
                <div className="bg-gray-800 p-2 rounded-full hover:bg-[#FF0000] hover:text-white cursor-pointer transition"><Youtube size={20} /></div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">முக்கிய இணைப்புகள்</h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                {CATEGORIES.slice(0, 8).map((cat) => (
                  <li key={cat.id}>
                    <button onClick={() => scrollToSection(cat.id)} className="hover:text-white hover:translate-x-1 transition-all flex items-center">
                      <span className="text-[#cc0000] mr-2">›</span> {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">தொடர்புக்கு</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#cc0000] mt-1" /> 
                  <span>எண் 45, அண்ணா சாலை,<br/>தேனாம்பேட்டை, சென்னை - 600018,<br/>தமிழ்நாடு.</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-[#cc0000]" /> 
                  <a href="mailto:editor@amazetimes.in" className="hover:text-white">editor@amazetimes.in</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-[#cc0000]" /> 
                  <span>+91 98765 43210</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-xs text-gray-500 text-center space-y-3">
            <p>© {new Date().getFullYear()} Amazetimes. அனைத்து உரிமையும் பாதுகாக்கப்பட்டவை.</p>
            <p className="font-mono text-gray-400">பதிவு எண் (PRGI NO): TNBIL/2023/88659</p>
            <p><a href="https://amazetimes.in/" className="hover:text-white">https://amazetimes.in/</a></p>
            <p className="max-w-4xl mx-auto pt-2 leading-relaxed opacity-70">
              இந்த இணையதளத்தில் வெளியிடப்படும் செய்திகள் பல்வேறு செய்தி நிறுவனங்கள், அறிக்கைகள் மற்றும் நேரடி தகவல்களின் அடிப்படையில் தொகுக்கப்படுபவை. 
              தனிப்பட்ட கருத்துக்களுக்கு நிர்வாகம் பொறுப்பல்ல.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;