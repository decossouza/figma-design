import './App.css'
import React, { useState, useEffect } from 'react';
import asset1 from './assets/761-1723.webp'
import asset2 from './assets/721-203.webp'
import asset3 from './assets/721-209.webp'
import asset4 from './assets/761-1725.webp'
import asset5 from './assets/721-221.webp'
import asset6 from './assets/721-228.webp'
import asset7 from './assets/721-234.webp'
import asset8 from './assets/761-1724.webp'
import asset9 from './assets/I721-201;334-1480.svg'
import asset10 from './assets/I721-207;334-1480.svg'
import asset11 from './assets/I721-214;334-1490.svg'
import asset12 from './assets/I721-220;334-1480.svg'
import asset13 from './assets/I721-226;334-1480.svg'
import asset14 from './assets/I721-232;334-1490.svg'
import asset15 from './assets/I721-257;337-1781.svg'
import asset16 from './assets/I721-261;337-1781.svg'
import asset17 from './assets/I721-265;337-1781.svg'
import asset18 from './assets/721-290.svg'
import asset19 from './assets/721-295.svg'
import asset20 from './assets/721-301.svg'
import asset21 from './assets/721-306.svg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // Adjust this value based on your fixed header height
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false); // Close menu after clicking a link
  };

  return (
    <div className="min-h-screen bg-white font-['Space_Grotesk'] overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto px-4 py-5 flex justify-between items-center">
          <div className="flex items-center">
            <img src={asset20} alt="Voro Lab Logo" className="h-10 w-auto" />
            <img src={asset21} alt="Lab" className="h-5 w-auto ml-1 mt-2" />
          </div>
          <div className={`absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none p-4 md:p-0 ${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-10`}>
            <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')} className="text-black text-xl font-normal hover:underline">home</a>
            <a href="#clientes" onClick={(e) => handleSmoothScroll(e, 'clientes')} className="text-black text-xl font-normal hover:underline">clientes</a>
            <a href="#servicos" onClick={(e) => handleSmoothScroll(e, 'servicos')} className="text-black text-xl font-normal hover:underline">serviços</a>
            <a href="#contato" onClick={(e) => handleSmoothScroll(e, 'contato')} className="text-black text-xl font-normal hover:underline">contato</a>
            <a href="https://wa.me/5527992945569?text=Olá,+gostaria+de+saber+mais+sobre+os+serviços+da+Voro+Lab" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-xl border border-[#191a23] text-black text-xl font-normal hover:bg-[#191a23] hover:text-white transition-colors duration-300 flex items-center justify-center">
              Fale conosco
            </a>
          </div>
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-black text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="flex flex-col items-start gap-8 md:w-1/2 animate-fade-in-up">
            <h1 className="text-black text-6xl md:text-7xl font-medium leading-tight">
              Devoramos ideias.<br />Criamos marcas vivas.
            </h1>
            <p className="text-black text-xl font-normal leading-relaxed">
              A Voro Lab é um estúdio criativo de branding, design e social media. Transformamos ideias em identidades com propósito.
            </p>
            <a href="https://wa.me/5527992945569?text=Olá,+gostaria+de+saber+mais+sobre+os+serviços+da+Voro+Lab" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[#191a23] rounded-xl text-white text-xl font-normal hover:bg-[#b9ff66] hover:text-black transition-all duration-300 transform hover:scale-105">
              Fale conosco
            </a>
          </div>
          <div className="md:w-1/2 flex justify-center animate-fade-in-up animation-delay-200">
            <img src={asset1} alt="Hero Illustration" className="w-full max-w-lg h-auto" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-black text-4xl font-medium bg-[#b9ff66] px-4 py-2 rounded-md inline-block">Serviços</h2>
            <p className="text-black text-lg font-normal mt-4 max-w-3xl">
              Branding, identidade visual, design gráfico, direção de arte, social media, marketing de conteúdo, criação de sites, landing pages, automação digital, sistemas de atendimento automático, consultoria estratégica, performance digital, funil de vendas, SEO, integração com domínio próprio, criação de logotipos, gestão de redes sociais, desenvolvimento de identidade visual, criação de automações para WhatsApp e e-mail, design de materiais impressos e digitais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[asset2, asset3, asset4, asset5, asset6, asset7].map((img, index) => (
              <a href="https://wa.me/5527992945569?text=Olá,+gostaria+de+saber+mais+sobre+os+serviços+da+Voro+Lab" target="_blank" rel="noopener noreferrer" key={index} className={`p-12 rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center transition-transform duration-300 transform hover:-translate-y-2 ${index % 3 === 0 ? 'bg-gray-100' : index % 3 === 1 ? 'bg-[#b9ff66]' : 'bg-[#191a23]'}`}>
                <div className="flex flex-col justify-center items-start gap-8">
                  <h3 className={`text-3xl font-medium leading-tight ${index % 3 === 2 ? 'text-white' : 'text-black'}`}>
                    {index === 0 && <>Desginer para <br />Mídias Sociais</>}
                    {index === 1 && <>Landing <br />Page</>}
                    {index === 2 && <>Social Media <br />Marketing</>}
                    {index === 3 && <>Email <br />Marketing</>}
                    {index === 4 && <>Processos <br />criativos</>}
                    {index === 5 && <>Análise de Dados <br />e automação</>}
                  </h3>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${index % 3 === 2 ? 'bg-white' : 'bg-[#191a23]'}`}>
                    <img src={[asset9, asset10, asset11, asset12, asset13, asset14][index]} alt="Arrow" className="w-4 h-auto" />
                  </div>
                </div>
                <img src={img} alt="Illustration" className="w-40 h-auto" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-16 p-12 bg-gray-100 rounded-[45px]">
          <div className="flex flex-col items-start gap-6 md:w-1/2">
            <h2 className="text-black text-4xl font-medium leading-tight">Precisando de uma carinha nova pra sua marca?</h2>
            <p className="text-black text-lg font-normal">Pronto para dar identidade à sua marca?</p>
            <a href="https://wa.me/5527992945569?text=Olá,+gostaria+de+saber+mais+sobre+os+serviços+da+Voro+Lab" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[#191a23] rounded-xl text-white text-xl font-normal hover:bg-[#b9ff66] hover:text-black transition-all duration-300 transform hover:scale-105">
              Fale conosco
            </a>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={asset8} alt="CTA Illustration" className="w-full max-w-sm h-auto" />
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clientes" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-black text-4xl font-medium bg-[#b9ff66] px-4 py-2 rounded-md inline-block">Clientes</h2>
            <p className="text-black text-lg font-normal mt-4">o que os clientes dizem sobre a Vorolab?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Testimonial 1 */}
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between transition-transform duration-300 transform hover:-translate-y-2">
              <p className="text-white text-lg font-normal leading-relaxed mb-6">
                "A Voro entendeu exatamente o que minha marca precisava. A identidade ficou perfeita."
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#b9ff66] text-lg font-normal">Marina Lopes</p>
                  <p className="text-white text-sm">Boreal Café</p>
                </div>
                <img src={asset15} alt="Arrow" className="w-4 h-auto" />
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between transition-transform duration-300 transform hover:-translate-y-2">
              <p className="text-white text-lg font-normal leading-relaxed mb-6">
                "Nosso Instagram finalmente parece uma marca de verdade."
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#b9ff66] text-lg font-normal">Luiza Ferreira</p>
                  <p className="text-white text-sm">Lumi Skin Care</p>
                </div>
                <img src={asset16} alt="Arrow" className="w-4 h-auto" />
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between transition-transform duration-300 transform hover:-translate-y-2">
              <p className="text-white text-lg font-normal leading-relaxed mb-6">
                "A equipe da VORO realmente superou nossas expectativas. Transformaram nossa identidade visual, otimizaram nosso branding e deram um toque moderno às nossas redes sociais. Resultado: mais engajamento, mais clientes e uma marca muito mais forte."
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#b9ff66] text-lg font-normal">Lucas Silva</p>
                  <p className="text-white text-sm">StartupTech</p>
                </div>
                <img src={asset17} alt="Arrow" className="w-4 h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Presence Section */}
      <section className="py-20 bg-[#b9ff66] text-center">
        <h2 className="text-black text-5xl font-medium">Sua presença digital</h2>
        <p className="text-black text-3xl font-normal mt-2">começa aqui!</p>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-[#191a23] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-10 border-b border-gray-700 pb-10">
            <div className="flex flex-col items-start">
              <div className="flex items-center mb-6">
                <img src={asset18} alt="Voro Lab Logo" className="h-10 w-auto" />
                <img src={asset19} alt="Lab" className="h-5 w-auto ml-1 mt-2" />
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')} className="text-white text-lg font-normal hover:underline">About us</a>
                <a href="#servicos" onClick={(e) => handleSmoothScroll(e, 'servicos')} className="text-white text-lg font-normal hover:underline">Services</a>
                <a href="#clientes" onClick={(e) => handleSmoothScroll(e, 'clientes')} className="text-white text-lg font-normal hover:underline">Use Cases</a>
                <a href="#contato" onClick={(e) => handleSmoothScroll(e, 'contato')} className="text-white text-lg font-normal hover:underline">Pricing</a>
              </div>
            </div>

            <div className="flex flex-col items-start">
              <h3 className="text-[#b9ff66] text-xl font-medium mb-6">Contatos</h3>
              <p className="text-white text-lg font-normal mb-2">Email: contato@vorolab.site</p>
              <p className="text-white text-lg font-normal mb-2">Tel: +55 27992945569</p>
              <p className="text-white text-lg font-normal">Vitoria - ES</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-lg">
            <p>© 2025 All Rights Reserved.</p>
            <a href="#" className="hover:underline">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/5527992945569?text=Olá,+gostaria+de+saber+mais+sobre+os+serviços+da+Voro+Lab" 
         className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-50"
         target="_blank" rel="noopener noreferrer" aria-label="Chat no WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.486 5.236 3.486 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.958-.501-5.659-1.457l-6.193 1.625zm6.597-3.807c1.324.711 2.845 1.081 4.391 1.081 5.252 0 9.517-4.265 9.518-9.519.001-5.253-4.264-9.519-9.518-9.519-5.254 0-9.518 4.266-9.518 9.519 0 1.414.395 2.77 1.149 3.946l-1.588 5.852 5.852-1.589zM8.077 13.993c-.195-.089-.887-.442-.963-.47-.077-.028-.13-.037-.184.037-.055.074-.211.27-.256.324-.045.054-.09.06-.166.033-.077-.027-.324-.119-.616-.382-.293-.262-.735-.656-.918-.99-.184-.335-.019-.309.136-.454.13-.13.293-.335.442-.501.15-.166.2-.21.28-.354.08-.145.04-.273-.02-.382-.06-.11-.184-.27-.256-.442-.073-.172-.003-.324.064-.335.054-.008.11-.004.166-.004.055 0 .11.001.166.001.077 0 .11-.037.166-.11.055-.073.184-.442.275-.616.09-.174.046-.145.033-.273-.013-.128-.11-.302-.22-.411-.11-.11-.244-.262-.298-.354-.054-.09-.109-.073-.166-.073-.055 0-.11-.004-.166-.004-.045 0-.11.015-.166.073-.055.074-.211.205-.211.492 0 .287.215.492.244.537.028.045.42.646.51.719.09.073.166.098.22.073.055-.025.354-.13.442-.184.09-.054.166-.04.302.028.136.068.856.37 1.007.437.15.068.244.049.335.028.09-.02.211-.082.395-.145.184-.064.11-.049.205.024.094.073.616 1.194.616 1.293 0 .099-.309.109-.442.166-.13.054-.324.166-.47.244z"/>
        </svg>
      </a>
    </div>
  )
}

export default App

