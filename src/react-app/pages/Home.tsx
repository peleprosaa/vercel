import { useEffect, useState } from 'react';
import { Clock, Shield, Truck, ChevronDown, Star } from 'lucide-react';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const [showContent, setShowContent] = useState(false);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load Vturb script and create player element
  useEffect(() => {
    const existingScript = document.querySelector('script[src*="converteai.net"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://scripts.converteai.net/e2d48136-1a75-4295-a447-20ebc4eda52f/players/693dc6d3b50e82e7e2e18acd/v4/player.js';
      script.async = true;
      document.head.appendChild(script);
    }

    // Create player element after script loads
    const playerContainer = document.getElementById('vturb-player-container');
    if (playerContainer && !playerContainer.querySelector('vturb-smartplayer')) {
      const player = document.createElement('vturb-smartplayer');
      player.setAttribute('id', 'vid-693dc6d3b50e82e7e2e18acd');
      player.style.display = 'block';
      player.style.margin = '0 auto';
      player.style.width = '100%';
      player.style.maxWidth = '720px';
      playerContainer.appendChild(player);
    }
  }, []);

  // Delay to show content after 90 seconds
  useEffect(() => {
    const delayTimer = setTimeout(() => {
      setShowContent(true);
    }, 90000); // 90 seconds

    return () => clearTimeout(delayTimer);
  }, []);

  // Allow natural scrolling
  useEffect(() => {
    document.body.style.overflow = 'auto';
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const faqItems = [
    {
      question: 'Como funciona a entrega?',
      answer: 'Enviamos via transportadora confiável. O prazo é de até 15 dias úteis após a confirmação do pagamento.'
    },
    {
      question: 'É seguro comprar aqui?',
      answer: 'Sim! Nosso site possui certificado de segurança SSL e processamos pagamentos através de plataformas seguras e confiáveis.'
    },
    {
      question: 'Posso trocar ou devolver?',
      answer: 'Sim! Você tem 7 dias para solicitar troca ou devolução conforme o Código de Defesa do Consumidor.'
    },
    {
      question: 'Como acompanho meu pedido?',
      answer: 'Após a compra, você receberá um código de rastreamento no seu email para acompanhar a entrega.'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      text: 'Produto excelente! Superou minhas expectativas. Recomendo!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'João Santos',
      text: 'Entrega rápida e produto de qualidade. Muito satisfeito!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'Ana Costa',
      text: 'Vale muito a pena! Já estou comprando mais unidades.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className={`bg-black text-white ${showContent ? 'min-h-screen' : 'flex items-center justify-center min-h-screen'}`}>
      {/* Hero Section - Always Visible */}
      <section className={`relative overflow-hidden px-4 ${showContent ? 'py-12' : 'py-8'}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-900/20 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 gold-text leading-tight">
            DESCUBRA O SEGREDO QUE VAI TRANSFORMAR SUA VIDA
          </h1>
          
          {/* Video Player Container */}
          <div 
            id="vturb-player-container"
            className="mb-8 mx-auto" 
            style={{ maxWidth: '720px', width: '100%' }}
          />
        </div>
      </section>

      {/* Content below video - Only shown after delay with fade-in */}
      {showContent && (
        <div 
          className="animate-fadeIn"
          style={{
            animation: 'fadeIn 1s ease-in-out'
          }}
        >
          {/* Countdown and Stock */}
          <section className="relative px-4 pb-12">
            <div className="max-w-4xl mx-auto text-center">
              {/* Countdown Timer */}
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 backdrop-blur-sm card-gold-border max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Clock className="w-6 h-6 text-yellow-500" />
                  <p className="text-lg font-semibold text-yellow-400">Esta Oferta Expira Em:</p>
                </div>
                <div className="text-5xl font-bold gold-text mb-2">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
              </div>

              {/* Stock Bar */}
              <div className="mb-8 p-4 rounded-xl bg-red-900/30 backdrop-blur-sm border-2 border-red-500/50 max-w-md mx-auto">
                <p className="text-red-400 font-bold text-lg">
                  ⚠️ Restam apenas 7 unidades com o bônus de hoje!
                </p>
              </div>
            </div>
          </section>

          {/* Offers Section */}
          <section className="py-16 px-4 bg-gradient-to-b from-transparent to-yellow-900/10">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gold-text">
                ESCOLHA SUA OFERTA
              </h2>
              <p className="text-center text-gray-300 mb-12 text-xl">
                Aproveite os preços especiais de hoje
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 - 1 Unidade */}
                <div className="bg-gradient-to-b from-gray-900 to-black rounded-2xl p-6 card-gold-border hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://d1yei2z3i6k35z.cloudfront.net/14529156/692b1dd4a8a19_Design_sem_nome_-_2025-11-29T132135.987-removebg-preview.png"
                    alt="1 Unidade"
                    className="w-full h-64 object-contain mb-6"
                  />
                  <h3 className="text-2xl font-bold mb-4 gold-text">1 Unidade</h3>
                  <div className="mb-6">
                    <p className="text-4xl font-bold text-yellow-500 mb-2">R$ 119,90</p>
                  </div>
                  
                  <div className="mb-6 text-left bg-black/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-yellow-400">Tabela Nutricional:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Porção: 100g</li>
                      <li>• Energia: 250 kcal</li>
                      <li>• Proteínas: 15g</li>
                      <li>• Carboidratos: 30g</li>
                      <li>• Gorduras: 8g</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-6 text-green-400">
                    <Truck className="w-5 h-5" />
                    <span className="font-semibold">Frete Grátis</span>
                  </div>

                  <button className="w-full py-4 rounded-xl gold-gradient font-bold text-black text-lg hover:scale-105 transition-transform gold-glow">
                    COMPRAR AGORA
                  </button>
                </div>

                {/* Card 2 - 2 Unidades */}
                <div className="bg-gradient-to-b from-gray-900 to-black rounded-2xl p-6 card-gold-border hover:scale-105 transition-transform duration-300 relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                    MAIS VENDIDO
                  </div>
                  <img 
                    src="https://d1yei2z3i6k35z.cloudfront.net/14529156/692da25017303_imagem_2025-12-01_111231993.png"
                    alt="Combo 2 Unidades"
                    className="w-full h-64 object-contain mb-6 mt-4"
                  />
                  <h3 className="text-2xl font-bold mb-4 gold-text">Combo 2 Unidades</h3>
                  <div className="mb-6">
                    <p className="text-4xl font-bold text-yellow-500 mb-2">R$ 165,90</p>
                    <p className="text-sm text-gray-400">Economize R$ 73,90</p>
                  </div>
                  
                  <div className="mb-6 text-left bg-black/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-yellow-400">Tabela Nutricional:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Porção: 100g</li>
                      <li>• Energia: 250 kcal</li>
                      <li>• Proteínas: 15g</li>
                      <li>• Carboidratos: 30g</li>
                      <li>• Gorduras: 8g</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-6 text-green-400">
                    <Truck className="w-5 h-5" />
                    <span className="font-semibold">Frete Grátis</span>
                  </div>

                  <button className="w-full py-4 rounded-xl gold-gradient font-bold text-black text-lg hover:scale-105 transition-transform gold-glow">
                    COMPRAR AGORA
                  </button>
                </div>

                {/* Card 3 - 3 Unidades */}
                <div className="bg-gradient-to-b from-gray-900 to-black rounded-2xl p-6 card-gold-border hover:scale-105 transition-transform duration-300 relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                    MELHOR VALOR
                  </div>
                  <img 
                    src="https://d1yei2z3i6k35z.cloudfront.net/14529156/692f815094a62_Design_sem_nome_-_2025-12-02T211512.088-removebg-preview.png"
                    alt="Kit 3 Unidades"
                    className="w-full h-64 object-contain mb-6 mt-4"
                  />
                  <h3 className="text-2xl font-bold mb-4 gold-text">Kit 3 Unidades</h3>
                  <div className="mb-6">
                    <p className="text-4xl font-bold text-yellow-500 mb-2">R$ 196,90</p>
                    <p className="text-sm text-gray-400">Economize R$ 162,80</p>
                  </div>
                  
                  <div className="mb-6 text-left bg-black/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-yellow-400">Tabela Nutricional:</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Porção: 100g</li>
                      <li>• Energia: 250 kcal</li>
                      <li>• Proteínas: 15g</li>
                      <li>• Carboidratos: 30g</li>
                      <li>• Gorduras: 8g</li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-6 text-green-400">
                    <Truck className="w-5 h-5" />
                    <span className="font-semibold">Frete Grátis</span>
                  </div>

                  <button className="w-full py-4 rounded-xl gold-gradient font-bold text-black text-lg hover:scale-105 transition-transform gold-glow">
                    COMPRAR AGORA
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-16 px-4 bg-gradient-to-b from-yellow-900/10 to-transparent">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gold-text">
                O QUE NOSSOS CLIENTES DIZEM
              </h2>
              <p className="text-center text-gray-300 mb-12 text-xl">
                Milhares de pessoas satisfeitas
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-gradient-to-b from-gray-900 to-black rounded-2xl p-6 card-gold-border">
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-yellow-400">{testimonial.name}</h4>
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 italic">"{testimonial.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Trust Seals */}
          <section className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 items-center justify-items-center">
                <div className="flex flex-col items-center text-center">
                  <Shield className="w-16 h-16 text-yellow-500 mb-3" />
                  <p className="font-semibold text-yellow-400">Site Seguro</p>
                  <p className="text-sm text-gray-400">Compra Protegida</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Truck className="w-16 h-16 text-yellow-500 mb-3" />
                  <p className="font-semibold text-yellow-400">Entrega Garantida</p>
                  <p className="text-sm text-gray-400">Até 15 dias úteis</p>
                </div>
                <div className="flex flex-col items-center text-center col-span-2 md:col-span-1">
                  <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mb-3">
                    <span className="text-3xl">✓</span>
                  </div>
                  <p className="font-semibold text-yellow-400">Garantia</p>
                  <p className="text-sm text-gray-400">7 dias para trocas</p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 px-4 bg-gradient-to-b from-transparent to-yellow-900/10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gold-text">
                DÚVIDAS FREQUENTES
              </h2>
              <p className="text-center text-gray-300 mb-12 text-xl">
                Tire suas dúvidas antes de comprar
              </p>

              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-gray-900 to-black rounded-xl overflow-hidden card-gold-border">
                    <button
                      onClick={() => setActiveQuestion(activeQuestion === index ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-yellow-900/10 transition-colors"
                    >
                      <span className="font-semibold text-lg text-yellow-400">{item.question}</span>
                      <ChevronDown 
                        className={`w-6 h-6 text-yellow-500 transition-transform ${
                          activeQuestion === index ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeQuestion === index && (
                      <div className="px-6 pb-6 text-gray-300">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 bg-black border-t border-yellow-900/30">
            <div className="max-w-6xl mx-auto text-center">
              <p className="text-gray-400 mb-4">
                © 2024 Todos os direitos reservados
              </p>
              <p className="text-gray-500 text-sm">
                CNPJ: 48.115.735/0001-97
              </p>
              <div className="mt-6 flex items-center justify-center gap-2">
                <Shield className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-400 text-sm">Ambiente Seguro - SSL Certificado</span>
              </div>
            </div>
          </footer>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
