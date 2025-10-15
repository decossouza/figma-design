import './App.css'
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
  return (
    <div className="min-h-screen bg-white font-['Space_Grotesk'] overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto px-4 py-5 flex justify-between items-center">
          <div className="flex items-center">
            <img src={asset20} alt="Voro Lab Logo" className="h-10 w-auto" />
            <img src={asset21} alt="Lab" className="h-5 w-auto ml-1 mt-2" />
          </div>
          <div className="hidden md:flex items-center space-x-10">
            <a href="#home" className="text-black text-xl font-normal hover:underline">home</a>
            <a href="#clientes" className="text-black text-xl font-normal hover:underline">clientes</a>
            <a href="#servicos" className="text-black text-xl font-normal hover:underline">serviços</a>
            <a href="#contato" className="text-black text-xl font-normal hover:underline">contato</a>
            <button className="px-8 py-4 rounded-xl border border-[#191a23] text-black text-xl font-normal hover:bg-[#191a23] hover:text-white transition-colors duration-300">
              Fale conosco
            </button>
          </div>
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-black text-2xl">
            ☰
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="flex flex-col items-start gap-8 md:w-1/2">
            <h1 className="text-black text-6xl md:text-7xl font-medium leading-tight">
              Devoramos ideias.<br />Criamos marcas vivas.
            </h1>
            <p className="text-black text-xl font-normal leading-relaxed">
              A Voro Lab é um estúdio criativo de branding, design e social media. Transformamos ideias em identidades com propósito.
            </p>
            <button className="px-8 py-4 bg-[#191a23] rounded-xl text-white text-xl font-normal hover:bg-[#b9ff66] hover:text-black transition-colors duration-300">
              Fale conosco
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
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
            {/* Card 1 */}
            <div className="p-12 bg-gray-100 rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-black text-3xl font-medium leading-tight">
                  Desginer para <br />Mídias Sociais
                </h3>
                <div className="w-10 h-10 bg-[#191a23] rounded-full flex items-center justify-center">
                  <img src={asset9} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset2} alt="Illustration" className="w-40 h-auto" />
            </div>

            {/* Card 2 */}
            <div className="p-12 bg-[#b9ff66] rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-black text-3xl font-medium leading-tight">
                  Landing <br />Page
                </h3>
                <div className="w-10 h-10 bg-[#191a23] rounded-full flex items-center justify-center">
                  <img src={asset10} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset3} alt="Illustration" className="w-40 h-auto" />
            </div>

            {/* Card 3 */}
            <div className="p-12 bg-[#191a23] rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-white text-3xl font-medium leading-tight">
                  Social Media <br />Marketing
                </h3>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <img src={asset11} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset4} alt="Illustration" className="w-40 h-auto" />
            </div>

            {/* Card 4 */}
            <div className="p-12 bg-gray-100 rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-black text-3xl font-medium leading-tight">
                  Email <br />Marketing
                </h3>
                <div className="w-10 h-10 bg-[#191a23] rounded-full flex items-center justify-center">
                  <img src={asset12} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset5} alt="Illustration" className="w-40 h-auto" />
            </div>

            {/* Card 5 */}
            <div className="p-12 bg-[#b9ff66] rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-black text-3xl font-medium leading-tight">
                  Processos <br />criativos
                </h3>
                <div className="w-10 h-10 bg-[#191a23] rounded-full flex items-center justify-center">
                  <img src={asset13} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset6} alt="Illustration" className="w-40 h-auto" />
            </div>

            {/* Card 6 */}
            <div className="p-12 bg-[#191a23] rounded-[45px] shadow-[0px_5px_0px_0px_rgba(25,26,35,1.00)] border border-[#191a23] flex justify-between items-center hover:translate-y-[-5px] transition-transform duration-300">
              <div className="flex flex-col justify-center items-start gap-8">
                <h3 className="text-white text-3xl font-medium leading-tight">
                  Análise de Dados <br />e automação
                </h3>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <img src={asset14} alt="Arrow" className="w-4 h-auto" />
                </div>
              </div>
              <img src={asset7} alt="Illustration" className="w-40 h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-16 p-12 bg-gray-100 rounded-[45px]">
          <div className="flex flex-col items-start gap-6 md:w-1/2">
            <h2 className="text-black text-4xl font-medium leading-tight">Precisando de uma carinha nova pra sua marca?</h2>
            <p className="text-black text-lg font-normal">Pronto para dar identidade à sua marca?</p>
            <button className="px-8 py-4 bg-[#191a23] rounded-xl text-white text-xl font-normal hover:bg-[#b9ff66] hover:text-black transition-colors duration-300">
              Fale conosco
            </button>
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
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between">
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
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between">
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
            <div className="p-10 bg-[#191a23] rounded-[45px] flex flex-col justify-between">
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
                <a href="#home" className="text-white text-lg font-normal hover:underline">About us</a>
                <a href="#servicos" className="text-white text-lg font-normal hover:underline">Services</a>
                <a href="#clientes" className="text-white text-lg font-normal hover:underline">Use Cases</a>
                <a href="#contato" className="text-white text-lg font-normal hover:underline">Pricing</a>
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
    </div>
  )
}

export default App

