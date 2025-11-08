'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ThemeToggle } from '@/components/theme-toggle'
import { useTheme } from 'next-themes'
import { 
  Globe, 
  Smartphone, 
  QrCode, 
  ArrowRightLeft, 
  Zap, 
  Wallet, 
  TrendingUp,
  Users,
  Rocket,
  Banknote,
  CreditCard,
  PiggyBank,
  Gift,
  Receipt,
  Shield,
  ChevronRight,
  Star,
  CheckCircle,
  Sparkles,
  Infinity,
  Network,
  Layers,
  Cpu,
  Bot
} from 'lucide-react'

export default function Home() {
  const [activeDemo, setActiveDemo] = useState('p2p')
  const [conversionAmount, setConversionAmount] = useState('100')
  const [fromCurrency, setFromCurrency] = useState('MXN')
  const [toCurrency, setToCurrency] = useState('USD')
  const [convertedAmount, setConvertedAmount] = useState('0')
  const [currentLang, setCurrentLang] = useState('es')
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currencies = [
    { code: 'MXN', name: 'Peso Mexicano', flag: '🇲🇽', symbol: '$' },
    { code: 'USD', name: 'Dólar Americano', flag: '🇺🇸', symbol: '$' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€' },
    { code: 'CNY', name: 'Yuan Chino', flag: '🇨🇳', symbol: '¥' },
    { code: 'JPY', name: 'Yen Japonés', flag: '🇯🇵', symbol: '¥' },
    { code: 'GBP', name: 'Libra Esterlina', flag: '🇬🇧', symbol: '£' },
    { code: 'CAD', name: 'Dólar Canadiense', flag: '🇨🇦', symbol: 'C$' },
    { code: 'AUD', name: 'Dólar Australiano', flag: '🇦🇺', symbol: 'A$' },
    { code: 'CHF', name: 'Franco Suizo', flag: '🇨🇭', symbol: 'Fr' },
    { code: 'INR', name: 'Rupia India', flag: '🇮🇳', symbol: '₹' },
    { code: 'BRL', name: 'Real Brasileño', flag: '🇧🇷', symbol: 'R$' },
    { code: 'ARS', name: 'Peso Argentino', flag: '🇦🇷', symbol: '$' },
    { code: 'COP', name: 'Peso Colombiano', flag: '🇨🇴', symbol: '$' },
    { code: 'CLP', name: 'Peso Chileno', flag: '🇨🇱', symbol: '$' },
    { code: 'PEN', name: 'Sol Peruano', flag: '🇵🇪', symbol: 'S/' },
    { code: 'KRW', name: 'Won Surcoreano', flag: '🇰🇷', symbol: '₩' },
    { code: 'SGD', name: 'Dólar Singapurense', flag: '🇸🇬', symbol: 'S$' },
    { code: 'HKD', name: 'Dólar de Hong Kong', flag: '🇭🇰', symbol: 'HK$' },
    { code: 'SEK', name: 'Corona Sueca', flag: '🇸🇪', symbol: 'kr' },
    { code: 'NOK', name: 'Corona Noruega', flag: '🇳🇴', symbol: 'kr' }
  ]

  const exchangeRates = {
    'MXN-USD': 0.059, 'MXN-EUR': 0.054, 'MXN-CNY': 0.41, 'MXN-JPY': 8.72,
    'MXN-GBP': 0.047, 'MXN-CAD': 0.081, 'MXN-AUD': 0.091, 'MXN-CHF': 0.051,
    'MXN-INR': 4.93, 'MXN-BRL': 0.29, 'MXN-ARS': 15.23, 'MXN-COP': 233.45,
    'MXN-CLP': 52.18, 'MXN-PEN': 0.20, 'MXN-KRW': 77.84, 'MXN-SGD': 0.080,
    'MXN-HKD': 0.462, 'MXN-SEK': 0.632, 'MXN-NOK': 0.625,
    'USD-MXN': 16.95, 'USD-EUR': 0.92, 'USD-CNY': 7.10, 'USD-JPY': 149.85,
    'USD-GBP': 0.79, 'USD-CAD': 1.36, 'USD-AUD': 1.53, 'USD-CHF': 0.87,
    'USD-INR': 83.12, 'USD-BRL': 4.91, 'USD-ARS': 367.45, 'USD-COP': 3925.18,
    'USD-CLP': 876.54, 'USD-PEN': 3.70, 'USD-KRW': 1308.24, 'USD-SGD': 1.35,
    'USD-HKD': 7.83, 'USD-SEK': 10.68, 'USD-NOK': 10.54,
    'EUR-MXN': 18.43, 'EUR-USD': 1.09, 'EUR-CNY': 7.71, 'EUR-JPY': 162.89,
    'EUR-GBP': 0.86, 'EUR-CAD': 1.48, 'EUR-AUD': 1.66, 'EUR-CHF': 0.94,
    'EUR-INR': 90.35, 'EUR-BRL': 5.34, 'EUR-ARS': 399.23, 'EUR-COP': 4266.45,
    'EUR-CLP': 952.78, 'EUR-PEN': 4.02, 'EUR-KRW': 1421.85, 'EUR-SGD': 1.47,
    'EUR-HKD': 8.51, 'EUR-SEK': 11.61, 'EUR-NOK': 11.46
  }

  const translations = {
    es: {
      title: 'Nexus Wallet',
      subtitle: 'Tu dinero, sin fronteras. Sin fricción.',
      description: 'La próxima generación de pagos globales construida sobre Interledger. Conecta el mundo financiero en una sola experiencia fluida e instantánea.',
      startDemo: 'Iniciar Demo',
      viewDocs: 'Ver Documentación',
      features: 'Características Revolucionarias',
      featuresDesc: 'Tecnología de vanguardia que redefine el futuro de las finanzas digitales.',
      interactiveDemo: 'Demo Interactiva',
      demoDesc: 'Experimenta la magia de los pagos globales en tiempo real.',
      currencyConverter: 'Conversor Global',
      converterDesc: 'Conversiones instantáneas con las mejores tasas del mercado.',
      useCases: 'Casos de Uso',
      useCasesDesc: 'Transformando la forma en que el mundo interactúa con el dinero.',
      roadmap: 'Roadmap',
      roadmapDesc: 'Nuestra visión para revolucionar las finanzas globales.',
      apiDemo: 'Consola de API',
      apiDemoDesc: 'Explora el poder de nuestra API directamente desde tu navegador.',
      ctaTitle: '¿Listo para el futuro de las finanzas?',
      ctaDesc: 'Únete a la revolución de los pagos globales sin fronteras.',
      startDeveloping: 'Comenzar a Desarrollar',
      viewTechnicalDocs: 'Ver Documentación Técnica'
    },
    en: {
      title: 'Nexus Wallet',
      subtitle: 'Your money, borderless. Frictionless.',
      description: 'The next generation of global payments built on Interledger. Connect the financial world in one seamless, instant experience.',
      startDemo: 'Start Demo',
      viewDocs: 'View Documentation',
      features: 'Revolutionary Features',
      featuresDesc: 'Cutting-edge technology redefining the future of digital finance.',
      interactiveDemo: 'Interactive Demo',
      demoDesc: 'Experience the magic of real-time global payments.',
      currencyConverter: 'Global Converter',
      converterDesc: 'Instant conversions with the best market rates.',
      useCases: 'Use Cases',
      useCasesDesc: 'Transforming how the world interacts with money.',
      roadmap: 'Roadmap',
      roadmapDesc: 'Our vision to revolutionize global finance.',
      apiDemo: 'API Console',
      apiDemoDesc: 'Explore the power of our API directly from your browser.',
      ctaTitle: 'Ready for the future of finance?',
      ctaDesc: 'Join the borderless global payments revolution.',
      startDeveloping: 'Start Developing',
      viewTechnicalDocs: 'View Technical Documentation'
    }
  }

  const t = translations[currentLang as keyof typeof translations]

  useEffect(() => {
    const rateKey = `${fromCurrency}-${toCurrency}`
    const rate = exchangeRates[rateKey as keyof typeof exchangeRates] || 1
    const converted = (parseFloat(conversionAmount || '0') * rate).toFixed(2)
    setConvertedAmount(converted)
  }, [conversionAmount, fromCurrency, toCurrency])

  const features = [
    {
      icon: <Network className="w-6 h-6" />,
      title: "Red Global Interconectada",
      description: "Conecta con cualquier billetera digital en el mundo a través de la red Interledger",
      tech: "Interledger Protocol",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Pagos Cuánticos",
      description: "Procesamiento de pagos instantáneos con tecnología de enrutamiento cuántico",
      tech: "Quantum Routing",
      color: "bg-gradient-to-r from-purple-500 to-pink-500"
    },
    {
      icon: <Infinity className="w-6 h-6" />,
      title: "Escalabilidad Infinita",
      description: "Capacidad para procesar millones de transacciones por segundo sin límites",
      tech: "Infinite Scale",
      color: "bg-gradient-to-r from-green-500 to-emerald-500"
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Multi-Layer Security",
      description: "Protección militar con múltiples capas de encriptación cuántica",
      tech: "Quantum Encryption",
      color: "bg-gradient-to-r from-red-500 to-orange-500"
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "AI-Powered Finance",
      description: "Inteligencia artificial que optimiza cada transacción en tiempo real",
      tech: "Neural Processing",
      color: "bg-gradient-to-r from-indigo-500 to-purple-500"
    },
    {
      icon: <Bot className="w-6 h-6" />,
      title: "Autonomous Agents",
      description: "Agentes autónomos que gestionan tus finanzas de forma inteligente",
      tech: "AI Agents",
      color: "bg-gradient-to-r from-yellow-500 to-orange-500"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Hyper-Streaming",
      description: "Transacciones de streaming ultra-rápidas para micro-pagos en tiempo real",
      tech: "Stream Protocol",
      color: "bg-gradient-to-r from-teal-500 to-cyan-500"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Zero-Knowledge Proofs",
      description: "Privacidad total con pruebas de conocimiento cero para cada transacción",
      tech: "ZK Technology",
      color: "bg-gradient-to-r from-gray-600 to-gray-800"
    }
  ]

  const demoFlows = [
    {
      id: 'p2p',
      title: 'Transferencia P2P Global',
      description: 'Envía dinero instantáneamente a cualquier persona en el mundo',
      steps: [
        { user: 'Usuario', action: 'Selecciona destinatario', detail: 'Global ID o QR code' },
        { user: 'Sistema', action: 'Calcula ruta óptima', detail: 'AI routing optimization' },
        { user: 'Usuario', action: 'Confirma con biometría', detail: 'Face ID / Huella' },
        { user: 'Interledger', action: 'Procesa en tiempo real', detail: '< 3 segundos global' },
        { user: 'Ambos', action: 'Reciben confirmación', detail: 'Notificación instantánea' }
      ]
    },
    {
      id: 'commerce',
      title: 'Comercio Global Instantáneo',
      description: 'Compra en cualquier tienda del mundo sin fronteras',
      steps: [
        { user: 'Comprador', action: 'Selecciona productos', detail: 'Tienda global' },
        { user: 'Sistema', action: 'Muestra precio localizado', detail: 'Conversión automática' },
        { user: 'Comprador', action: 'Paga con un click', detail: 'One-click payment' },
        { user: 'Interledger', action: 'Procesa multi-divisa', detail: 'Cross-chain settlement' },
        { user: 'Tienda', action: 'Recibe pago', detail: 'En su moneda local' }
      ]
    },
    {
      id: 'subscription',
      title: 'Suscripciones Globales',
      description: 'Suscríbete a servicios de cualquier país sin complicaciones',
      steps: [
        { user: 'Servicio', action: 'Configura suscripción', detail: 'Multi-currency pricing' },
        { user: 'Usuario', action: 'Se suscribe', detail: 'Autorización única' },
        { user: 'AI', action: 'Optimiza pagos', detail: 'Smart scheduling' },
        { user: 'Interledger', action: 'Procesa recurrentemente', detail: 'Auto-conversion' },
        { user: 'Servicio', action: 'Recibe pagos', detail: 'Sin fricción' }
      ]
    }
  ]

  if (!mounted) return null

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} text-foreground transition-colors duration-300`}>
      {/* Language and Theme Selectors */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={currentLang === 'es' ? 'default' : 'outline'}
            onClick={() => setCurrentLang('es')}
            className={`${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20' : 'bg-white/80 backdrop-blur-sm border-gray-200 text-gray-800 hover:bg-white'}`}
          >
            🇪🇸 ES
          </Button>
          <Button
            size="sm"
            variant={currentLang === 'en' ? 'default' : 'outline'}
            onClick={() => setCurrentLang('en')}
            className={`${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20' : 'bg-white/80 backdrop-blur-sm border-gray-200 text-gray-800 hover:bg-white'}`}
          >
            🇺🇸 EN
          </Button>
        </div>
        <ThemeToggle />
      </div>

      {/* Hero Section */}
      <section className={`relative overflow-hidden ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-3xl' : 'bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-3xl'}`}></div>
        <div className="absolute inset-0">
          <div className={`absolute top-20 left-20 w-72 h-72 ${theme === 'dark' ? 'bg-purple-500' : 'bg-blue-400'} rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse`}></div>
          <div className={`absolute top-40 right-20 w-96 h-96 ${theme === 'dark' ? 'bg-cyan-500' : 'bg-purple-400'} rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000`}></div>
          <div className={`absolute -bottom-8 left-40 w-80 h-80 ${theme === 'dark' ? 'bg-pink-500' : 'bg-pink-400'} rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000`}></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-32">
          <div className="text-center max-w-5xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gradient-to-r from-blue-400 to-purple-400'} rounded-3xl blur-xl opacity-50 animate-pulse`}></div>
                <div className={`relative p-6 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-xl border-white/20' : 'bg-white/80 backdrop-blur-xl border-gray-200'} rounded-3xl`}>
                  <Wallet className="w-20 h-20" />
                </div>
              </div>
            </div>
            
            <div className="mb-8">
              <h1 className={`text-6xl md:text-8xl font-bold mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-white via-blue-200 to-purple-200' : 'bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600'} bg-clip-text text-transparent`}>
                {t.title}
              </h1>
              <p className={`text-2xl md:text-3xl mb-6 ${theme === 'dark' ? 'text-blue-200' : 'text-blue-600'} font-light`}>
                {t.subtitle}
              </p>
              <p className={`text-lg md:text-xl mb-12 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} max-w-3xl mx-auto leading-relaxed`}>
                {t.description}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className={`px-8 py-4 text-lg font-semibold ${theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0'}`}
                onClick={() => document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t.startDemo}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className={`px-8 py-4 text-lg font-semibold ${theme === 'dark' ? 'border-white/30 text-white hover:bg-white/10 backdrop-blur-sm' : 'border-gray-300 text-gray-800 hover:bg-gray-100'}`}
                onClick={() => document.getElementById('api-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Globe className="w-6 h-6 mr-3" />
                {t.viewDocs}
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg className={`w-full h-24 ${theme === 'dark' ? 'text-slate-900' : 'text-gray-50'}`} preserveAspectRatio="none" viewBox="0 0 1440 54">
            <path fill="currentColor" d="M0 22L120 16.7C240 11 480 1.00001 720 0.700012C960 1.00001 1200 11 1320 16.7L1440 22V54H1320C1200 54 960 54 720 54C480 54 240 54 120 54H0V22Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-24 relative ${theme === 'dark' ? '' : 'bg-white/50'}`}>
        <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-b from-transparent to-purple-900/20' : 'bg-gradient-to-b from-transparent to-blue-50/50'}`}></div>
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className={`text-5xl font-bold mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-blue-400 to-purple-400' : 'bg-gradient-to-r from-blue-600 to-purple-600'} bg-clip-text text-transparent`}>
              {t.features}
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} max-w-3xl mx-auto`}>
              {t.featuresDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className={`${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200 hover:bg-white/90'} transition-all duration-300 hover:scale-105 group`}>
                <CardHeader>
                  <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <CardTitle className={`text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mb-3`}>{feature.title}</CardTitle>
                  <Badge className={`${theme === 'dark' ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border-blue-400/30' : 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-blue-300'} w-fit`}>
                    {feature.tech}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo-section" className={`py-24 ${theme === 'dark' ? 'bg-gradient-to-b from-transparent to-blue-900/20' : 'bg-gradient-to-b from-transparent to-purple-50/50'}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className={`text-5xl font-bold mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-cyan-400 to-blue-400' : 'bg-gradient-to-r from-cyan-600 to-blue-600'} bg-clip-text text-transparent`}>
              {t.interactiveDemo}
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t.demoDesc}
            </p>
          </div>

          <Tabs value={activeDemo} onValueChange={setActiveDemo} className="max-w-6xl mx-auto">
            <TabsList className={`grid w-full grid-cols-3 ${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200'}`}>
              <TabsTrigger value="p2p" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>P2P Global</TabsTrigger>
              <TabsTrigger value="commerce" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>Comercio</TabsTrigger>
              <TabsTrigger value="subscription" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>Suscripciones</TabsTrigger>
            </TabsList>

            {demoFlows.map((flow) => (
              <TabsContent key={flow.id} value={flow.id} className="mt-8">
                <Card className={`${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200'}`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <ArrowRightLeft className="w-8 h-8 text-cyan-500" />
                      <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>{flow.title}</span>
                    </CardTitle>
                    <CardDescription className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} text-lg`}>{flow.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {flow.steps.map((step, index) => (
                        <div key={index} className={`flex items-start gap-4 p-6 ${theme === 'dark' ? 'bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10' : 'bg-gray-50/80 backdrop-blur-sm border-gray-200 hover:bg-gray-100/80'} rounded-xl transition-colors`}>
                          <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold`}>
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{step.user}:</span>
                              <span className="text-cyan-500">{step.action}</span>
                            </div>
                            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{step.detail}</p>
                          </div>
                          {index < flow.steps.length - 1 && (
                            <ChevronRight className={`w-6 h-6 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} flex-shrink-0 mt-2`} />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Global Currency Converter */}
      <section className={`py-24 ${theme === 'dark' ? '' : 'bg-white/50'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`text-5xl font-bold mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-green-400 to-emerald-400' : 'bg-gradient-to-r from-green-600 to-emerald-600'} bg-clip-text text-transparent`}>
                {t.currencyConverter}
              </h2>
              <p className={`text-xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t.converterDesc}
              </p>
            </div>

            <Card className={`${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Banknote className="w-8 h-8 text-green-500" />
                  <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Conversor Global de Divisas</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>De</label>
                    <div className="flex gap-3">
                      <select 
                        value={fromCurrency} 
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className={`flex-1 px-4 py-3 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white' : 'bg-white border-gray-200 text-gray-900'} rounded-xl focus:border-cyan-400 focus:outline-none`}
                      >
                        {currencies.map(curr => (
                          <option key={curr.code} value={curr.code} className={theme === 'dark' ? 'bg-slate-800' : 'bg-white'}>
                            {curr.flag} {curr.code} - {curr.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        value={conversionAmount}
                        onChange={(e) => setConversionAmount(e.target.value)}
                        className={`flex-1 px-4 py-3 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white' : 'bg-white border-gray-200 text-gray-900'} rounded-xl focus:border-cyan-400 focus:outline-none`}
                        placeholder="Cantidad"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>A</label>
                    <div className="flex gap-3">
                      <select 
                        value={toCurrency} 
                        onChange={(e) => setToCurrency(e.target.value)}
                        className={`flex-1 px-4 py-3 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white' : 'bg-white border-gray-200 text-gray-900'} rounded-xl focus:border-cyan-400 focus:outline-none`}
                      >
                        {currencies.map(curr => (
                          <option key={curr.code} value={curr.code} className={theme === 'dark' ? 'bg-slate-800' : 'bg-white'}>
                            {curr.flag} {curr.code} - {curr.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={convertedAmount}
                        readOnly
                        className={`flex-1 px-4 py-3 ${theme === 'dark' ? 'bg-white/5 backdrop-blur-sm border-white/10 text-gray-300' : 'bg-gray-50 border-gray-200 text-gray-700'} rounded-xl`}
                        placeholder="Resultado"
                      />
                    </div>
                  </div>
                </div>

                <div className={`p-6 ${theme === 'dark' ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-400/30' : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300'} rounded-xl`}>
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className={`font-semibold text-green-600 text-lg`}>Cotización en Tiempo Real</span>
                  </div>
                  <p className={`text-green-700 text-lg mb-2`}>
                    {conversionAmount} {fromCurrency} = {convertedAmount} {toCurrency}
                  </p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-green-300' : 'text-green-600'}`}>
                    Tasa Interledger optimizada • Comisión 0.1% • Entrega inmediata
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* API Demo Section */}
      <section id="api-section" className={`py-24 ${theme === 'dark' ? 'bg-gradient-to-b from-transparent to-purple-900/20' : 'bg-gradient-to-b from-transparent to-blue-50/50'}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className={`text-5xl font-bold mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-purple-400 to-pink-400' : 'bg-gradient-to-r from-purple-600 to-pink-600'} bg-clip-text text-transparent`}>
              {t.apiDemo}
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t.apiDemoDesc}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className={`${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Shield className="w-8 h-8 text-purple-500" />
                  <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Consola de API Nexus</span>
                </CardTitle>
                <CardDescription className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} text-lg`}>
                  Explora los endpoints de Interledger - GNAP, Quotes, Transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="quote" className="w-full">
                  <TabsList className={`grid w-full grid-cols-3 ${theme === 'dark' ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white/80 backdrop-blur-xl border-gray-200'}`}>
                    <TabsTrigger value="quote" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>Cotización</TabsTrigger>
                    <TabsTrigger value="wallet" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>Billetera</TabsTrigger>
                    <TabsTrigger value="transaction" className={`${theme === 'dark' ? 'text-white data-[state=active]:bg-white/10' : 'text-gray-800 data-[state=active]:bg-gray-100'}`}>Transacción</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="quote" className="mt-6">
                    <APIDemo 
                      endpoint="/api/quote"
                      method="GET"
                      params={[
                        { name: 'from', type: 'select', options: currencies.map(c => c.code), defaultValue: 'MXN' },
                        { name: 'to', type: 'select', options: currencies.map(c => c.code), defaultValue: 'USD' },
                        { name: 'amount', type: 'number', defaultValue: '100' }
                      ]}
                    />
                  </TabsContent>
                  
                  <TabsContent value="wallet" className="mt-6">
                    <APIDemo 
                      endpoint="/api/wallets"
                      method="GET"
                      params={[
                        { name: 'walletId', type: 'text', defaultValue: 'nexus-wallet-americas-001' }
                      ]}
                    />
                  </TabsContent>
                  
                  <TabsContent value="transaction" className="mt-6">
                    <APIDemo 
                      endpoint="/api/transactions"
                      method="POST"
                      params={[
                        { name: 'fromWallet', type: 'text', defaultValue: 'nexus-wallet-americas-001' },
                        { name: 'toWallet', type: 'text', defaultValue: 'nexus-wallet-asia-001' },
                        { name: 'amount', type: 'number', defaultValue: '100' },
                        { name: 'fromCurrency', type: 'select', options: currencies.map(c => c.code), defaultValue: 'MXN' },
                        { name: 'toCurrency', type: 'select', options: currencies.map(c => c.code), defaultValue: 'USD' },
                        { name: 'description', type: 'text', defaultValue: 'Transacción Nexus' }
                      ]}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-32 relative overflow-hidden ${theme === 'dark' ? '' : 'bg-gradient-to-r from-blue-600 to-purple-600'}`}>
        <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-90' : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-90'}`}></div>
        <div className="absolute inset-0">
          <div className={`absolute top-20 left-20 w-96 h-96 ${theme === 'dark' ? 'bg-white' : 'bg-white'} rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse`}></div>
          <div className={`absolute bottom-20 right-20 w-80 h-80 ${theme === 'dark' ? 'bg-cyan-300' : 'bg-cyan-300'} rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse animation-delay-2000`}></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            {t.ctaTitle}
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-blue-100 leading-relaxed">
            {t.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold"
              onClick={() => alert('Starting development process...')}
            >
              <Rocket className="w-6 h-6 mr-3" />
              {t.startDeveloping}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
              onClick={() => window.open('https://docs.nexus-wallet.global', '_blank')}
            >
              <Globe className="w-6 h-6 mr-3" />
              {t.viewTechnicalDocs}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// API Demo Component
function APIDemo({ endpoint, method, params }: { 
  endpoint: string, 
  method: string, 
  params: Array<{ name: string, type: string, options?: string[], defaultValue?: string }> 
}) {
  const [paramValues, setParamValues] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const defaults: Record<string, string> = {}
    params.forEach(param => {
      if (param.defaultValue) {
        defaults[param.name] = param.defaultValue
      }
    })
    setParamValues(defaults)
  }, [params])

  const handleParamChange = (name: string, value: string) => {
    setParamValues(prev => ({ ...prev, [name]: value }))
  }

  const executeRequest = async () => {
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      let url = endpoint
      const queryString = new URLSearchParams()
      
      Object.entries(paramValues).forEach(([key, value]) => {
        if (value) queryString.append(key, value)
      })
      
      if (method === 'GET' && queryString.toString()) {
        url += `?${queryString.toString()}`
      }

      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        }
      }

      if (method === 'POST') {
        options.body = JSON.stringify(paramValues)
      }

      const res = await fetch(url, options)
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Request failed')
      }

      setResponse(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {params.map(param => (
          <div key={param.name} className="flex items-center gap-3">
            <label className={`text-sm font-medium w-32 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{param.name}:</label>
            {param.type === 'select' ? (
              <select
                value={paramValues[param.name] || ''}
                onChange={(e) => handleParamChange(param.name, e.target.value)}
                className={`flex-1 px-4 py-2 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white' : 'bg-white border-gray-200 text-gray-900'} rounded-lg focus:border-cyan-400 focus:outline-none`}
              >
                {param.options?.map(option => (
                  <option key={option} value={option} className={theme === 'dark' ? 'bg-slate-800' : 'bg-white'}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                type={param.type}
                value={paramValues[param.name] || ''}
                onChange={(e) => handleParamChange(param.name, e.target.value)}
                className={`flex-1 px-4 py-2 ${theme === 'dark' ? 'bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'} rounded-lg focus:border-cyan-400 focus:outline-none`}
                placeholder={param.name}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Button 
          onClick={executeRequest} 
          disabled={loading} 
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
        >
          {loading ? 'Ejecutando...' : `Ejecutar ${method} ${endpoint}`}
        </Button>
        <Badge variant="outline" className="border-cyan-400 text-cyan-600">{method}</Badge>
      </div>

      {error && (
        <div className={`p-4 ${theme === 'dark' ? 'bg-red-500/10 border-red-400/30' : 'bg-red-50 border-red-200'} rounded-xl`}>
          <p className="text-red-600 font-medium">Error:</p>
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      )}

      {response && (
        <div className={`p-6 ${theme === 'dark' ? 'bg-green-500/10 border-green-400/30' : 'bg-green-50 border-green-200'} rounded-xl`}>
          <p className="text-green-600 font-medium mb-3">Respuesta:</p>
          <pre className={`text-xs ${theme === 'dark' ? 'bg-black/30 text-green-100 border-green-400/20' : 'bg-gray-900 text-green-100 border-green-300'} p-4 rounded-lg border overflow-auto max-h-96`}>
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}