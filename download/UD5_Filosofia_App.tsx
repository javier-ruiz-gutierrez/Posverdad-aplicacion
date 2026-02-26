'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, 
  Brain, 
  Target, 
  MessageSquare, 
  AlertTriangle,
  CheckCircle, 
  XCircle,
  ChevronRight,
  Menu,
  X,
  FileText,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  Eye,
  ThumbsUp,
  GraduationCap,
  Users,
  Volume2,
  PenTool,
  Scroll,
  Shield,
  Video,
  Clapperboard,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

// Main Component
export default function PhilosophyUnit() {
  const [activeSection, setActiveSection] = useState<string>('intro')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  
  const sections = [
    { id: 'intro', title: 'Introducción', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'conocimiento', title: 'Conocimiento', icon: <Brain className="w-4 h-4" /> },
    { id: 'verdad', title: 'Teorías de la Verdad', icon: <Target className="w-4 h-4" /> },
    { id: 'oralidad', title: 'Oralidad', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'postverdad', title: 'Posverdad', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'producto', title: 'Producto Final', icon: <Clapperboard className="w-4 h-4" /> },
  ]

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-slate-100">
        {/* Mobile Header */}
        <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-slate-800">Filosofía - 1º Bachillerato</h1>
            <div className="w-10" />
          </div>
        </header>

        {/* Sidebar */}
        <aside className={cn(
          "fixed top-0 left-0 h-full bg-white/95 backdrop-blur-sm border-r border-slate-200 z-40 transition-transform duration-300 w-72",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}>
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-slate-800">Filosofía</h1>
                  <p className="text-xs text-slate-500">1º Bachillerato</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 leading-tight">Diseñado por</p>
                <p className="text-[10px] font-medium text-slate-600 leading-tight">Javier Ruiz Gutiérrez</p>
                <p className="text-[10px] text-amber-600 leading-tight">@javiruiz.filosofia</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-4 right-4 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-3 py-4">
            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    setActiveSection(section.id)
                    setSidebarOpen(false)
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200",
                    activeSection === section.id 
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25" 
                      : "text-slate-600 hover:bg-slate-100"
                  )}
                >
                  <span className={cn(
                    "flex-shrink-0",
                    activeSection === section.id ? "text-white" : "text-slate-400"
                  )}>
                    {section.icon}
                  </span>
                  <span className="flex-1 text-sm font-medium">{section.title}</span>
                </button>
              ))}
            </nav>
          </ScrollArea>

          {/* Unit Title */}
          <div className="p-4 border-t border-slate-200">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-white">
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Unidad Didáctica</p>
              <p className="font-semibold text-sm leading-tight">UD 5: La verdad en la era de la posverdad</p>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="lg:ml-72 transition-all duration-300">
          <div className="pt-16 lg:pt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeSection === 'intro' && <IntroSection />}
                {activeSection === 'conocimiento' && <ConocimientoSection />}
                {activeSection === 'verdad' && <VerdadSection />}
                {activeSection === 'oralidad' && <OralidadSection />}
                {activeSection === 'postverdad' && <PostverdadSection />}
                {activeSection === 'producto' && <ProductoSection />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}

// ============================================
// CAPA 1: INTRODUCCIÓN
// ============================================
function IntroSection() {
  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <img 
            src="/athens-assembly.png" 
            alt="Asamblea de Atenas" 
            className="w-full h-64 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <Badge className="mb-3 bg-amber-500/90 text-white border-0">Unidad Didáctica</Badge>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-3">
              UD 5: La verdad en la era de la posverdad
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Un viaje filosófico desde la Atenas clásica hasta la era digital
            </p>
          </div>
        </div>

        {/* Introducción general */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardContent className="pt-6">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              ¿Qué significa <strong>"saber"</strong> algo? ¿Es posible alcanzar la <strong>verdad</strong> o solo tenemos opiniones? 
              ¿Por qué hoy resulta tan fácil convencernos de cosas que no son ciertas? Estas preguntas conectan la filosofía clásica 
              con uno de los desafíos más urgentes de nuestro tiempo: la <strong>posverdad</strong> y la desinformación.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              A lo largo de esta unidad analizaremos qué es el <strong>conocimiento</strong> y qué condiciones debe cumplir, 
              exploraremos las principales <strong>teorías sobre la verdad</strong> —desde el dogmatismo hasta el escepticismo—, 
              viajaremos al origen de la filosofía para comprender el <strong>paso del mito al logos</strong> y el debate entre 
              sofistas y filósofos sobre el poder de la palabra, y finalmente estudiaremos cómo funcionan las <strong>fake news</strong> 
              y qué recursos tenemos para defendernos de la manipulación en la era digital.
            </p>
          </CardContent>
        </Card>

        {/* Mapa conceptual */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <Lightbulb className="w-5 h-5" />
              Mapa Conceptual de la Unidad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-emerald-500/20 rounded-xl p-4 border border-emerald-500/30">
                  <h4 className="font-semibold text-emerald-300 mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    Conocimiento
                  </h4>
                  <p className="text-slate-300 text-sm">
                    ¿Qué es conocer? Analizaremos la definición clásica del conocimiento como 
                    <strong className="text-emerald-300"> Creencia Verdadera Justificada (JTB)</strong>, 
                    explorando cada uno de sus componentes y los problemas que plantea.
                  </p>
                </div>
                
                <div className="bg-blue-500/20 rounded-xl p-4 border border-blue-500/30">
                  <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Teorías de la Verdad
                  </h4>
                  <p className="text-slate-300 text-sm">
                    Cinco posturas ante la verdad: <strong className="text-blue-300">dogmatismo, escepticismo, 
                    relativismo, perspectivismo y realismo</strong>. ¿Es posible alcanzar la verdad objetiva?
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-500/20 rounded-xl p-4 border border-purple-500/30">
                  <h4 className="font-semibold text-purple-300 mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Oralidad
                  </h4>
                  <p className="text-slate-300 text-sm">
                    El paso del <strong className="text-purple-300">mito al logos</strong>: de la oralidad poética 
                    a la filosofía. La crítica de Platón a los poetas y el debate entre sofistas y filósofos 
                    sobre el poder de la palabra.
                  </p>
                </div>
                
                <div className="bg-red-500/20 rounded-xl p-4 border border-red-500/30">
                  <h4 className="font-semibold text-red-300 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Posverdad
                  </h4>
                  <p className="text-slate-300 text-sm">
                    El desafío contemporáneo: cuando las emociones importan más que los hechos. 
                    <strong className="text-red-300"> Desinformación, fake news y alfabetización mediática</strong> 
                    en la era digital.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hilo conductor */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-amber-500" />
              El Hilo Conductor: ¿Qué relación guarda el hablar con la verdad?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
              <p className="text-slate-700 leading-relaxed mb-4">
                Esta es la pregunta central que atraviesa toda nuestra unidad. En la Atenas del siglo V a.C., 
                la palabra pública era una <strong>tecnología social decisiva</strong>: en el ágora, en los tribunales, 
                en la asamblea, los ciudadanos debatían sobre lo justo y lo injusto, lo verdadero y lo falso.
              </p>
              <p className="text-slate-700 leading-relaxed mb-4">
                Pero no todas las palabras son iguales. Platón distinguió entre:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-purple-600 mb-2">Palabra Poética</h4>
                  <p className="text-sm text-slate-600">
                    Transmite tradición, crea identificación emocional, pero puede quedarse en la apariencia.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-emerald-600 mb-2">Palabra Retórica</h4>
                  <p className="text-sm text-slate-600">
                    Persuade, convence, mueve voluntades... pero puede producir creencia sin conocimiento.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-amber-600 mb-2">Palabra Dialéctica</h4>
                  <p className="text-sm text-slate-600">
                    Pide razones, distingue conceptos, busca coherencia con lo real. Es la palabra de la filosofía.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conexión entre temas */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-500" />
              ¿Cómo se relacionan los temas?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Del Conocimiento a la Verdad</h4>
                  <p className="text-slate-600 text-sm">
                    Para saber qué es el conocimiento, necesitamos entender qué es la verdad. Si el conocimiento 
                    es "creencia verdadera justificada", ¿qué significa que algo sea verdadero?
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">De la Verdad a la Oralidad</h4>
                  <p className="text-slate-600 text-sm">
                    La pregunta por la verdad se planteó históricamente en el contexto de un debate sobre la palabra: 
                    ¿puede la retórica producir conocimiento? ¿Nos acerca la poesía a la verdad o nos aleja de ella?
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">De la Oralidad a la Posverdad</h4>
                  <p className="text-slate-600 text-sm">
                    El debate entre retórica y dialéctica que planteó Platón hace 2400 años es sorprendentemente 
                    actual: en la era de las redes sociales, ¿cómo distinguimos la palabra que enseña de la que 
                    solo persuade?
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ============================================
// CAPA 2: CONOCIMIENTO
// ============================================
function ConocimientoSection() {
  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-3 bg-emerald-500/90 text-white border-0">Capa 2</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            ¿Qué es Conocer?
          </h1>
          <p className="text-slate-600 text-lg">
            La teoría del conocimiento como Creencia Verdadera Justificada
          </p>
        </div>

        {/* Pregunta inicial */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
          <CardContent className="pt-6">
            <div className="text-center">
              <Brain className="w-12 h-12 mx-auto mb-4 text-emerald-300" />
              <h2 className="text-2xl font-bold mb-4">La Pregunta Fundamental</h2>
              <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
                "¿Qué significa <strong className="text-white">saber</strong> algo?"
              </p>
              <p className="text-emerald-200 mt-4">
                ¿Saber es lo mismo que creer? ¿Podemos saber algo falso? ¿Qué diferencia el conocimiento 
                de una simple opinión?
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Diferencia entre saber, creer y opinar */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              Antes de definir: ¿Saber, creer u opinar?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 mb-6">
              En el lenguaje cotidiano usamos estos verbos casi indistintamente, pero filosóficamente 
              tienen significados muy diferentes:
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-slate-400">
                <h4 className="font-semibold text-slate-700 text-lg mb-3">Opinión (Dóxa)</h4>
                <p className="text-slate-600 text-sm mb-3">
                  Juicio que no está suficientemente fundamentado. Puede ser verdadero o falso, 
                  pero carece de garantía.
                </p>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-xs text-slate-500 mb-1">Ejemplo:</p>
                  <p className="text-sm text-slate-700 italic">"Creo que mañana hará buen tiempo"</p>
                  <p className="text-xs text-slate-500 mt-1">→ No tengo certeza, es una impresión</p>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-700 text-lg mb-3">Creencia</h4>
                <p className="text-slate-600 text-sm mb-3">
                  Afirmación que un sujeto sostiene como verdadera. Implica un compromiso mental 
                  con la verdad de una proposición.
                </p>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-xs text-slate-500 mb-1">Ejemplo:</p>
                  <p className="text-sm text-slate-700 italic">"Cree que existe vida en otros planetas"</p>
                  <p className="text-xs text-slate-500 mt-1">→ Puede ser verdadera o falsa, pero él la sostiene</p>
                </div>
              </div>
              
              <div className="bg-emerald-50 rounded-xl p-5 border-l-4 border-emerald-500">
                <h4 className="font-semibold text-emerald-700 text-lg mb-3">Saber (Episteme)</h4>
                <p className="text-slate-600 text-sm mb-3">
                  Conocimiento genuino. No es solo creer algo verdadero, sino tener <strong>razones</strong> 
                  para creerlo.
                </p>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-xs text-slate-500 mb-1">Ejemplo:</p>
                  <p className="text-sm text-slate-700 italic">"Sé que 7 × 8 = 56"</p>
                  <p className="text-xs text-slate-500 mt-1">→ Es verdad, lo creo, y entiendo por qué</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* La definición JTB */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-teal-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-emerald-800">
              <CheckCircle className="w-6 h-6" />
              La Definición Clásica: JTB
            </CardTitle>
            <CardDescription className="text-emerald-700 text-base">
              Justified True Belief = Creencia Verdadera Justificada
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
              <p className="text-lg text-slate-700 text-center">
                Desde Platón hasta la epistemología contemporánea, el conocimiento se ha definido como:
              </p>
              <p className="text-2xl font-bold text-center text-emerald-700 mt-4">
                "Saber que p = Creer que p + p es verdadera + Tener justificación para creer que p"
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* Condición 1 */}
              <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <span className="text-3xl font-bold text-emerald-600">1</span>
                </div>
                <h3 className="text-xl font-bold text-emerald-700 mb-2">Verdad</h3>
                <p className="text-slate-600 mb-4">
                  La proposición debe ser <strong>verdadera</strong> en la realidad
                </p>
                <div className="bg-emerald-50 rounded-lg p-3 text-left">
                  <p className="text-xs text-emerald-600 font-medium mb-1">No puedes "saber" algo falso:</p>
                  <p className="text-sm text-slate-600 italic">"Sé que la Luna es de queso"</p>
                  <p className="text-xs text-red-500 mt-1">→ Imposible, porque es falso</p>
                </div>
              </div>

              {/* Condición 2 */}
              <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-600">2</span>
                </div>
                <h3 className="text-xl font-bold text-blue-700 mb-2">Creencia</h3>
                <p className="text-slate-600 mb-4">
                  El sujeto debe <strong>creer</strong> activamente la proposición
                </p>
                <div className="bg-blue-50 rounded-lg p-3 text-left">
                  <p className="text-xs text-blue-600 font-medium mb-1">No puedes saber lo que no crees:</p>
                  <p className="text-sm text-slate-600 italic">"La Tierra gira" (pero no lo creo)</p>
                  <p className="text-xs text-red-500 mt-1">→ No es conocimiento si no hay creencia</p>
                </div>
              </div>

              {/* Condición 3 */}
              <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
                  <span className="text-3xl font-bold text-amber-600">3</span>
                </div>
                <h3 className="text-xl font-bold text-amber-700 mb-2">Justificación</h3>
                <p className="text-slate-600 mb-4">
                  Debes tener <strong>razones o evidencia</strong> para tu creencia
                </p>
                <div className="bg-amber-50 rounded-lg p-3 text-left">
                  <p className="text-xs text-amber-600 font-medium mb-1">Una corazonada no es conocimiento:</p>
                  <p className="text-sm text-slate-600 italic">"Sé que ganará tal caballo" (por intuición)</p>
                  <p className="text-xs text-red-500 mt-1">→ Sin razones, es solo adivinación</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ejemplos desarrollados */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ThumbsUp className="w-5 h-5 text-emerald-500" />
              Ejemplos de Conocimiento Genuino
            </CardTitle>
            <CardDescription>
              Casos donde las tres condiciones se cumplen perfectamente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Ejemplo 1 */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-lg">1</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 text-lg mb-3">
                      "Sé que 2 + 2 = 4"
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                          <span className="font-medium text-emerald-700">Verdad</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Es objetivamente verdadero que 2 + 2 = 4. Esta verdad no depende de 
                          nadie que la piense.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                          <span className="font-medium text-blue-700">Creencia</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Yo creo firmemente que 2 + 2 = 4. No lo dudo ni lo cuestiono.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-amber-500" />
                          <span className="font-medium text-amber-700">Justificación</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Entiendo la aritmética básica. Puedo demostrarlo: si tengo dos objetos 
                          y añado dos más, tendré cuatro.
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 bg-emerald-100 rounded-lg p-3">
                      <p className="text-emerald-800 text-sm">
                        <strong>Conclusión:</strong> Las tres condiciones se cumplen → Hay conocimiento genuino.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ejemplo 2 */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-lg">2</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 text-lg mb-3">
                      "Sé que estoy leyendo esto ahora mismo"
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                          <span className="font-medium text-emerald-700">Verdad</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Es verdadero que estás leyendo este texto en este momento. Es un hecho.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                          <span className="font-medium text-blue-700">Creencia</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Crees que estás leyendo. Tu mente asiente a esta proposición.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-amber-500" />
                          <span className="font-medium text-amber-700">Justificación</span>
                        </div>
                        <p className="text-slate-600 text-sm">
                          Tienes evidencia directa: ves las palabras con tus ojos, comprendes 
                          su significado.
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 bg-blue-100 rounded-lg p-3">
                      <p className="text-blue-800 text-sm">
                        <strong>Conclusión:</strong> Este es un ejemplo de conocimiento perceptivo directo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Problemas con cada componente */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              ¿Tan simple es? Problemas con cada componente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-emerald-50 rounded-xl p-5 border-l-4 border-emerald-500">
                <h4 className="font-semibold text-emerald-700 mb-2">Problemas con la Verdad</h4>
                <p className="text-slate-600 text-sm mb-2">
                  ¿Cómo sabemos que algo es verdadero? ¿Qué significa que una proposición 
                  "corresponda con la realidad"? ¿Tenemos acceso directo a la realidad?
                </p>
                <p className="text-slate-500 text-xs italic">
                  Estas preguntas nos llevan a la siguiente capa: Teorías de la Verdad.
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-700 mb-2">Problemas con la Creencia</h4>
                <p className="text-slate-600 text-sm">
                  ¿Es la creencia un estado mental "todo o nada"? ¿Podemos creer algo inconscientemente? 
                  ¿Qué pasa cuando decimos creer algo pero actuamos como si no lo creyéramos?
                </p>
              </div>
              
              <div className="bg-amber-50 rounded-xl p-5 border-l-4 border-amber-500">
                <h4 className="font-semibold text-amber-700 mb-2">Problemas con la Justificación</h4>
                <p className="text-slate-600 text-sm">
                  ¿Qué cuenta como "buena justificación"? ¿Basta con tener alguna razón, 
                  o la razón debe ser "sólida"? ¿Cómo evitamos el círculo vicioso o la cadena infinita 
                  de justificaciones?
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Síntesis */}
        <Card className="border-0 shadow-xl bg-slate-800 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <Lightbulb className="w-5 h-5" />
              En resumen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 text-lg leading-relaxed">
              La definición de conocimiento como <strong className="text-white">Creencia Verdadera Justificada</strong> 
              nos da un marco conceptual claro para analizar qué significa "saber" algo. Aunque cada componente 
              plantea problemas filosóficos profundos, esta definición sigue siendo el punto de partida 
              fundamental de la epistemología.
            </p>
            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <p className="text-amber-300 text-sm">
                💡 La pregunta por la verdad es tan importante que dedicaremos toda la siguiente capa 
                a explorar las diferentes posturas filosóficas sobre ella.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ============================================
// CAPA 3: TEORÍAS DE LA VERDAD
// ============================================
function VerdadSection() {
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null)

  const positions = [
    {
      name: 'Dogmatismo',
      thesis: 'Conocer es posible y el contacto sujeto-objeto se da por supuesto',
      appeal: 'Confianza espontánea en la razón y en la experiencia cotidiana',
      objection: 'Puede ser ingenuo: presupone lo que debería justificar',
      example: {
        statement: '"Si lo veo con mis propios ojos, tiene que ser verdadero"',
        analysis: 'El dogmático asume que la percepción es transparente y nos da acceso directo a la realidad. No cuestiona los límites de nuestros sentidos ni la posibilidad de error.'
      },
      color: 'from-blue-500 to-blue-600',
      icon: <Eye className="w-5 h-5" />
    },
    {
      name: 'Escepticismo',
      thesis: 'No podemos alcanzar verdad segura, o al menos debemos suspender el juicio',
      appeal: 'Señala errores, obliga a argumentar mejor, puede funcionar como duda metódica',
      objection: 'Si es radical, se autocontradice: afirma como verdad que no hay verdad',
      example: {
        statement: '"Con dos argumentos igual de fuertes, suspendo el juicio: no afirmo nada"',
        analysis: 'El escéptico practica la epoché (suspensión del juicio). Ante la imposibilidad de decidir entre argumentos contradictorios, prefiere no comprometerse con ninguna verdad.'
      },
      color: 'from-slate-500 to-slate-600',
      icon: <HelpCircle className="w-5 h-5" />
    },
    {
      name: 'Relativismo',
      thesis: 'No hay verdad universalmente válida: depende de marcos culturales, época o contexto',
      appeal: 'Da cuenta de la diversidad histórica y cultural de las creencias humanas',
      objection: 'Problema de autorreferencia: si "toda verdad es relativa" ¿esa frase también es relativa?',
      example: {
        statement: '"En mi cultura es verdad X; en la tuya, verdad Y: ambas valen por igual"',
        analysis: 'El relativista sostiene que no hay un punto de vista privilegiado. Cada cultura o contexto tiene sus propias verdades, y ninguna puede juzgar a otra.'
      },
      color: 'from-purple-500 to-purple-600',
      icon: <Users className="w-5 h-5" />
    },
    {
      name: 'Perspectivismo',
      thesis: 'Toda verdad humana se da desde un punto de vista, pero las perspectivas pueden integrarse',
      appeal: 'Reconoce los límites del sujeto sin renunciar a la posibilidad de verdad',
      objection: '¿Cómo se integran las perspectivas? Sin criterios de complementariedad, puede deslizarse hacia relativismo',
      example: {
        statement: '"Mi versión no agota el tema: necesito otras perspectivas para acercarme mejor"',
        analysis: 'El perspectivista (como Ortega y Gasset) reconoce que cada sujeto ve un aspecto de la realidad. La verdad no es imposible, pero es el resultado de integrar múltiples puntos de vista.'
      },
      color: 'from-teal-500 to-teal-600',
      icon: <Lightbulb className="w-5 h-5" />
    },
    {
      name: 'Realismo',
      thesis: 'Hay una realidad independiente de la conciencia; la verdad es concordancia con lo real',
      appeal: 'Explica la intersubjetividad y la estabilidad: lo que varios perciben, lo que persiste',
      objection: 'Dificultad de acceso: ¿cómo garantizar que nuestras representaciones "copian" lo real?',
      example: {
        statement: '"La Tierra gira alrededor del Sol aunque nadie lo crea: los hechos no dependen de opiniones"',
        analysis: 'El realista sostiene que existe una realidad objetiva independiente de nuestras creencias. La verdad es que nuestros juicios se ajusten a esa realidad.'
      },
      color: 'from-amber-500 to-amber-600',
      icon: <Target className="w-5 h-5" />
    }
  ]

  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-3 bg-blue-500/90 text-white border-0">Capa 3</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            Posturas ante la Verdad
          </h1>
          <p className="text-slate-600 text-lg">
            Cinco formas de entender nuestra relación con la verdad y el conocimiento
          </p>
        </div>

        {/* Introducción */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardContent className="pt-6">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              En la capa anterior vimos que el conocimiento requiere <strong>verdad</strong>. Pero esto plantea 
              una pregunta fundamental: <strong>¿qué es la verdad?</strong> Y más importante aún: 
              <strong>¿podemos conocerla?</strong>
            </p>
            <p className="text-slate-700 leading-relaxed">
              Las cinco posturas que veremos a continuación no son teorías sobre qué es la verdad, 
              sino posiciones sobre la <strong>posibilidad, validez y alcance</strong> del conocimiento humano. 
              Cada una nace de una intuición fuerte, pero también enfrenta objeciones importantes.
            </p>
          </CardContent>
        </Card>

        {/* Tabla comparativa */}
        <Card className="mb-8 border-0 shadow-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
            <CardTitle>Tabla Comparativa</CardTitle>
            <CardDescription className="text-slate-400">
              Haz clic en cada fila para ver una explicación más detallada
            </CardDescription>
          </CardHeader>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-100">
                  <TableHead className="font-semibold">Postura</TableHead>
                  <TableHead className="font-semibold">Tesis Central</TableHead>
                  <TableHead className="font-semibold">Punto Fuerte</TableHead>
                  <TableHead className="font-semibold">Objeción Principal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {positions.map((pos, index) => (
                  <TableRow 
                    key={index}
                    className={cn(
                      "cursor-pointer transition-colors",
                      selectedPosition === index ? "bg-amber-50" : "hover:bg-slate-50"
                    )}
                    onClick={() => setSelectedPosition(selectedPosition === index ? null : index)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-white bg-gradient-to-br",
                          pos.color
                        )}>
                          {pos.icon}
                        </div>
                        <span className="font-medium">{pos.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600">{pos.thesis}</TableCell>
                    <TableCell className="text-slate-600">{pos.appeal}</TableCell>
                    <TableCell className="text-slate-600">{pos.objection}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Vista expandida */}
        <AnimatePresence>
          {selectedPosition !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className={cn(
                "mb-8 border-0 shadow-xl text-white bg-gradient-to-br",
                positions[selectedPosition].color
              )}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    {positions[selectedPosition].icon}
                    <h3 className="text-2xl font-bold">{positions[selectedPosition].name}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white/80 mb-2">Tesis Central</h4>
                      <p className="text-lg mb-4">{positions[selectedPosition].thesis}</p>
                      
                      <div className="bg-white/10 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-white/80 mb-1">Punto Fuerte</h4>
                        <p className="text-sm">{positions[selectedPosition].appeal}</p>
                      </div>
                      
                      <div className="bg-white/10 rounded-lg p-4">
                        <h4 className="font-semibold text-white/80 mb-1">Objeción Principal</h4>
                        <p className="text-sm">{positions[selectedPosition].objection}</p>
                      </div>
                    </div>
                    
                    <div className="bg-white/15 rounded-xl p-5">
                      <h4 className="font-semibold text-white/90 mb-3">Ejemplo Detallado</h4>
                      <p className="text-lg italic mb-3">
                        {positions[selectedPosition].example.statement}
                      </p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {positions[selectedPosition].example.analysis}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botones de selección rápida */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {positions.map((pos, index) => (
            <button
              key={index}
              onClick={() => setSelectedPosition(index)}
              className={cn(
                "p-4 rounded-xl text-white text-center transition-all duration-300",
                "bg-gradient-to-br",
                pos.color,
                selectedPosition === index ? "ring-2 ring-offset-2 ring-white scale-105" : "hover:scale-102"
              )}
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-white/20 flex items-center justify-center">
                {pos.icon}
              </div>
              <p className="font-semibold text-sm">{pos.name}</p>
            </button>
          ))}
        </div>

        {/* Conexión con siguiente capa */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-600 to-violet-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              De la Verdad a la Oralidad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-100 mb-4">
              La pregunta por la verdad no surge en el vacío. En la Atenas clásica, se planteó 
              en el contexto de un debate sobre la <strong className="text-white">palabra</strong>: 
              ¿puede la retórica producir conocimiento? ¿Nos acerca la poesía a la verdad o nos aleja de ella?
            </p>
            <p className="text-purple-100">
              En la siguiente capa exploraremos cómo el <strong className="text-white">paso del mito al logos</strong> 
              representa una transformación en la forma de entender la verdad y el conocimiento.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ============================================
// CAPA 4: ORALIDAD
// ============================================
function OralidadSection() {
  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-3 bg-purple-500/90 text-white border-0">Capa 4</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            Oralidad: del Mito al Logos
          </h1>
          <p className="text-slate-600 text-lg">
            La transformación de la palabra en la Grecia clásica
          </p>
        </div>

        {/* Introducción histórica */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scroll className="w-5 h-5 text-purple-500" />
              El Contexto Histórico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-4">
              En el siglo V a.C., Atenas vive una transformación cultural sin precedentes. 
              La ciudad-estado democrática coloca la <strong>palabra pública</strong> en el centro de la vida política: 
              en la asamblea (ekklesía), en los tribunales (heliasta), en la educación, el poder 
              pertenece a quien sabe hablar.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              Pero este protagonismo de la palabra genera un conflicto: <strong>¿qué tipo de palabra educa?</strong> 
              <strong> ¿Qué tipo de palabra conduce a la verdad?</strong> Tres grupos compiten por el monopolio 
              de la educación: los poetas, los sofistas y los filósofos.
            </p>
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <p className="text-purple-800 text-sm">
                <strong>El giro antropológico:</strong> Los filósofos presocráticos habían preguntado por la naturaleza 
                (physis). Ahora, con Sócrates y los sofistas, la pregunta se desplaza hacia el ser humano 
                (anthropos), la sociedad y el lenguaje. Es el paso de la filosofía de la naturaleza 
                a la filosofía del ser humano.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* El paso del mito al logos */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-purple-600 to-violet-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-200">
              <Volume2 className="w-5 h-5" />
              El Paso del Mito al Logos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold text-purple-200 mb-3 flex items-center gap-2">
                  <Scroll className="w-4 h-4" />
                  Oralidad Poética (Mito)
                </h4>
                <ul className="space-y-2 text-purple-100 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Transmisión oral de saberes tradicionales
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Los poetas (aoidoi, rapsodas) son "voceros de los dioses"
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    La verdad viene de la inspiración divina (enthusiasmós)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Recursos: ritmo, métrica, imágenes emotivas
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Función social: cohesionar la comunidad, transmitir valores
                  </li>
                </ul>
              </div>
              
              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold text-purple-200 mb-3 flex items-center gap-2">
                  <PenTool className="w-4 h-4" />
                  Palabra Filosófica (Logos)
                </h4>
                <ul className="space-y-2 text-purple-100 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Búsqueda racional de la verdad
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Los filósofos argumentan, no "inspiran"
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    La verdad se alcanza mediante el diálogo y la razón
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Recursos: definición, argumentación, examen crítico
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-300">•</span>
                    Función social: formar ciudadanos críticos
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-purple-100 text-sm">
                <strong className="text-white">Importante:</strong> El "paso del mito al logos" no significa que el mito desaparezca. 
                Significa que surge una nueva forma de entender la verdad: como resultado de la razón humana, 
                no de la revelación divina. El mito sigue vivo, pero la filosofía ofrece una alternativa.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Los poetas y el pasado mítico */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scroll className="w-5 h-5 text-purple-500" />
              Los Poetas: Guardianes de la Tradición
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              Homero y Hesíodo no eran meros "entretenedores". Eran los <strong>educadores de Grecia</strong>. 
              Sus poemas transmitían todo lo que un griego necesitaba saber: el origen del mundo, 
              las hazañas de los héroes, los valores de la comunidad, el lugar de los dioses.
            </p>
            
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-200 mb-6">
              <h4 className="font-semibold text-slate-800 mb-4">Características de la oralidad poética</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Memoria cultural</p>
                      <p className="text-sm text-slate-600">Los poemas son "almacenes" de conocimiento tradicional</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Identificación emocional</p>
                      <p className="text-sm text-slate-600">El público se identifica con héroes y sus destinos</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Cohesión social</p>
                      <p className="text-sm text-slate-600">Los recitales públicos refuerzan la comunidad</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Autoridad divina</p>
                      <p className="text-sm text-slate-600">El poeta habla en nombre de las Musas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Verdad por tradición</p>
                      <p className="text-sm text-slate-600">Lo que dicen los poemas es verdad porque siempre se ha dicho</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-1" />
                    <div>
                      <p className="font-medium text-slate-700">Performance ritual</p>
                      <p className="text-sm text-slate-600">La recitación es un acto social y casi sagrado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-100 rounded-xl p-4">
              <p className="text-slate-600 text-sm italic">
                "Canta, diosa, la cólera del Pelida Aquiles..." (Homero, Ilíada)
              </p>
              <p className="text-slate-500 text-xs mt-2">
                El poeta invoca a la Musa para que le "inspire" la verdad. No es él quien sabe; 
                es la diosa quien le dicta lo que debe cantar.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* La crítica de Platón a los poetas */}
        <Card className="mb-8 border-0 shadow-xl bg-slate-800 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <XCircle className="w-5 h-5" />
              La Crítica de Platón a los Poetas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 leading-relaxed mb-6">
              Platón, en el libro X de la República, plantea una de las críticas más influyentes 
              de la historia de la filosofía. Su argumento central: <strong className="text-white">la poesía mimética 
              no nos acerca a la verdad, sino que nos aleja de ella</strong>.
            </p>
            
            {/* El argumento de la cama */}
            <div className="bg-white/5 rounded-xl p-6 mb-6">
              <h4 className="font-semibold text-amber-300 mb-4">El Argumento de la Cama</h4>
              <div className="grid md:grid-cols-3 gap-6 items-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-amber-500/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-amber-300">1</span>
                  </div>
                  <p className="text-slate-300">La <strong className="text-white">Idea</strong> de cama</p>
                  <p className="text-xs text-slate-400 mt-1">La Forma eterna y perfecta</p>
                  <p className="text-xs text-amber-300 mt-2">Realidad verdadera</p>
                </div>
                <div className="text-center">
                  <ArrowRight className="w-8 h-8 text-slate-500 mx-auto" />
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-500/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-300">2</span>
                  </div>
                  <p className="text-slate-300">La cama del <strong className="text-white">carpintero</strong></p>
                  <p className="text-xs text-slate-400 mt-1">Copia particular e imperfecta</p>
                  <p className="text-xs text-blue-300 mt-2">1° alejamiento de la verdad</p>
                </div>
              </div>
              
              <div className="flex justify-center my-4">
                <ArrowRight className="w-8 h-8 text-slate-500" />
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-purple-300">3</span>
                </div>
                <p className="text-slate-300">La cama del <strong className="text-white">pintor</strong></p>
                <p className="text-xs text-slate-400 mt-1">Copia de la copia</p>
                <p className="text-xs text-purple-300 mt-2">2° alejamiento de la verdad</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-500/20 rounded-xl p-4 border border-red-500/30">
                <h5 className="font-semibold text-red-300 mb-2">Problema epistemológico</h5>
                <p className="text-slate-300 text-sm">
                  El poeta no sabe cómo son las cosas realmente; solo imita cómo "parecen ser". 
                  Produce <strong className="text-red-300">apariencias de conocimiento</strong>, no conocimiento.
                </p>
              </div>
              <div className="bg-amber-500/20 rounded-xl p-4 border border-amber-500/30">
                <h5 className="font-semibold text-amber-300 mb-2">Problema ético-político</h5>
                <p className="text-slate-300 text-sm">
                  La poesía apela a las emociones, no a la razón. Puede formar ciudadanos 
                  que se dejan llevar por pasiones, no por juicio racional.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sofistas vs Filósofos */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-500" />
              Sofistas vs. Filósofos: El Debate sobre la Oratoria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              En la Atenas democrática, <strong>saber hablar bien</strong> era poder político. 
              Los sofistas ofrecían enseñar el arte de la persuasión (retórica) a cambio de dinero. 
              Los filósofos, especialmente Sócrates y Platón, cuestionaron profundamente este modelo.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sofistas */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                <h4 className="font-semibold text-emerald-700 text-lg mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Los Sofistas
                </h4>
                
                <div className="mb-4">
                  <p className="text-sm text-slate-600 mb-3">
                    Maestros itinerantes que enseñaban el arte de persuadir. Sus representantes 
                    más conocidos son Protágoras, Gorgias e Isócrates.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                  <p className="text-xs text-slate-500 mb-2">Tesis de Gorgias (Encomio de Helena):</p>
                  <p className="text-slate-700 text-sm italic">
                    "La palabra es un poderoso soberano. Puede eliminar el miedo, quitar la pena, 
                    crear la alegría, aumentar la compasión..."
                  </p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5" />
                    <span className="text-slate-600">La retórica es una <strong>técnica (techné)</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5" />
                    <span className="text-slate-600">Su objetivo es <strong>persuadir</strong>, no enseñar</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5" />
                    <span className="text-slate-600">La verdad es <strong>relativa</strong> (Protágoras: "El hombre es la medida")</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5" />
                    <span className="text-slate-600">Educación para el <strong>éxito político</strong></span>
                  </div>
                </div>
              </div>
              
              {/* Filósofos */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                <h4 className="font-semibold text-amber-700 text-lg mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Los Filósofos (Sócrates, Platón)
                </h4>
                
                <div className="mb-4">
                  <p className="text-sm text-slate-600 mb-3">
                    No cobraban por enseñar. Su método no era la retórica sino la dialéctica: 
                    el diálogo que busca la verdad mediante preguntas y respuestas.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                  <p className="text-xs text-slate-500 mb-2">Crítica de Sócrates (en el Gorgias de Platón):</p>
                  <p className="text-slate-700 text-sm italic">
                    "La retórica no es un arte, sino una rutina que produce satisfacción y placer. 
                    Hay dos tipos de persuasión: una que produce creencia sin conocimiento, 
                    y otra que produce conocimiento."
                  </p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                    <span className="text-slate-600">La dialéctica busca <strong>definiciones precisas</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                    <span className="text-slate-600">Su objetivo es la <strong>verdad</strong>, no la persuasión</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                    <span className="text-slate-600">Examina cada afirmación pidiendo <strong>razones</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                    <span className="text-slate-600">Educación para la <strong>sabiduría</strong> y la virtud</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Cuadro resumen */}
            <div className="mt-6 bg-slate-800 text-white rounded-xl p-6">
              <h5 className="font-semibold text-amber-400 mb-4">El punto central del debate</h5>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-emerald-400 font-medium mb-2">Para los sofistas:</p>
                  <p className="text-slate-300 text-sm">
                    La palabra puede crear verdades, mover voluntades, cambiar opiniones. 
                    Su poder es <strong className="text-white">práctico</strong>: lo importante es persuadir.
                  </p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-amber-400 font-medium mb-2">Para Platón:</p>
                  <p className="text-slate-300 text-sm">
                    La palabra puede persuadir sin enseñar. Su poder es <strong className="text-white">peligroso</strong>: 
                    produce creencia sin conocimiento, apariencia de verdad sin verdad real.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conexión con posverdad */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-red-600 to-orange-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              Conexión con el Presente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-100 leading-relaxed mb-4">
              El debate que Platón planteó hace 2400 años es sorprendentemente actual. 
              En la era de las redes sociales, la "retórica" ha adquirido un poder inmenso: 
              <strong className="text-white"> ¿cuántos discursos virales persuaden sin enseñar?</strong>
            </p>
            <p className="text-red-100 leading-relaxed">
              En la última capa, exploraremos cómo el concepto de <strong className="text-white">posverdad</strong> 
              actualiza esta tensión entre la palabra que persuade y la palabra que busca la verdad.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ============================================
// CAPA 5: POSVERDAD
// ============================================
function PostverdadSection() {
  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-3 bg-red-500/90 text-white border-0">Capa 5</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            Posverdad y Desinformación
          </h1>
          <p className="text-slate-600 text-lg">
            El desafío contemporáneo de la verdad en la era digital
          </p>
        </div>

        {/* Definición de posverdad */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-red-600 to-orange-600 text-white">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-red-300" />
              <h2 className="text-2xl font-bold mb-2">La Palabra del Año 2016</h2>
              <p className="text-red-200">Oxford Dictionaries eligió "posverdad" como palabra del año</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="font-semibold text-red-200 mb-3">Definición (Real Academia Española):</h3>
              <p className="text-xl italic">
                "Distorsión deliberada de una realidad que manipula las creencias y emociones 
                de la gente para influir en la opinión pública y en las actitudes sociales."
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ¿Qué es la posverdad? */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-red-500" />
              ¿Qué es realmente la posverdad?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              El prefijo "pos-" no significa que la verdad haya desaparecido, sino que 
              <strong> ha perdido su relevancia</strong>. En el régimen de posverdad, lo que importa 
              no es si algo es verdadero o falso, sino si <strong>conecta con las emociones y creencias</strong> 
              del público.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 rounded-xl p-5 border border-red-200">
                <h4 className="font-semibold text-red-700 mb-3">Antes (cultura de la verdad)</h4>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Los hechos tenían peso propio</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Se exigían evidencias y pruebas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Los medios verificaban las noticias</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>La autoridad se basaba en la credibilidad</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-orange-50 rounded-xl p-5 border border-orange-200">
                <h4 className="font-semibold text-orange-700 mb-3">Ahora (cultura de la posverdad)</h4>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                    <span>Los hechos compiten con las emociones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                    <span>Lo que "se siente verdad" cuenta más</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                    <span>Cualquiera puede publicar sin filtro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                    <span>La viralidad importa más que la veracidad</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conexión con Platón */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <Lightbulb className="w-5 h-5" />
              La Intuición de Platón, Actualizada
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              Platón diagnosticó hace 24 siglos algo que hoy vemos con claridad: 
              <strong> el discurso puede mover voluntades sin enseñar nada</strong>. 
              La retórica sofística y la posverdad contemporánea comparten una estructura similar.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 flex items-center justify-center">
                  <Scroll className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">En la antigüedad</h4>
                <p className="text-sm text-slate-600">
                  Los sofistas enseñaban a persuadir en los tribunales y la asamblea. 
                  El objetivo era ganar el debate, no descubrir la verdad.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">El diagnóstico de Platón</h4>
                <p className="text-sm text-slate-600">
                  La retórica produce <strong>creencia sin conocimiento</strong>. 
                  Persuade, pero no enseña. Puede convencer de lo falso.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">En la actualidad</h4>
                <p className="text-sm text-slate-600">
                  Las fake news y la desinformación operan igual: apelan a emociones, 
                  confirman prejuicios, viralizan sin verificar.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mecanismos de la desinformación */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" />
              Mecanismos de la Desinformación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              La desinformación es <strong>contenido intencionalmente falso diseñado para causar daño</strong>. 
              No es lo mismo que la información falsa sin intención (misinformation), sino que implica 
              una estrategia deliberada de engaño.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-red-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Fake News</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Noticias completamente falsas que imitan el formato periodístico legítimo. 
                    Buscan ser compartidas masivamente.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Ejemplo: Titulares sensacionalistas sobre políticos, celebridades o eventos 
                    que nunca ocurrieron.
                  </p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-orange-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Deepfakes</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Videos, audios o imágenes manipulados con inteligencia artificial. 
                    Pueden hacer que alguien diga o haga cosas que nunca hizo.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Ejemplo: Videos de políticos "diciendo" declaraciones falsas.
                  </p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-amber-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Descontextualización</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Tomar un hecho real pero presentarlo fuera de contexto para que 
                    signifique algo diferente.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Ejemplo: Una foto de un evento de 2015 presentada como si fuera de 2024.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-purple-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Burbujas de Filtro</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Los algoritmos de redes sociales nos muestran contenido que confirma 
                    nuestras creencias preexistentes.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Consecuencia: Cada vez vemos menos puntos de vista diferentes.
                  </p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-blue-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Cámaras de Eco</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Grupos donde las mismas ideas se amplifican y refuerzan mutuamente, 
                    sin crítica externa.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Consecuencia: Las creencias se vuelven más extremas.
                  </p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-5 border-l-4 border-teal-500">
                  <h4 className="font-semibold text-slate-800 mb-2">Astroturfing</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Crear la apariencia de un movimiento popular espontáneo cuando 
                    en realidad está organizado desde arriba.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Ejemplo: Bots y cuentas falsas que difunden un mensaje coordinadamente.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Por qué creemos la desinformación */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-500" />
              ¿Por qué Funciona? Sesgos Cognitivos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-6">
              La desinformación aprovecha vulnerabilidades de nuestra mente. No somos 
              "máquinas racionales" que evalúan fríamente los hechos; tenemos sesgos que 
              pueden ser explotados.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border border-purple-200">
                <h4 className="font-semibold text-purple-700 mb-2">Sesgo de Confirmación</h4>
                <p className="text-sm text-slate-600">
                  Tendemos a creer y compartir información que confirma lo que ya pensamos. 
                  Rechazamos lo que contradice nuestras creencias.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
                <h4 className="font-semibold text-blue-700 mb-2">Efecto de Repetición</h4>
                <p className="text-sm text-slate-600">
                  Cuanto más vemos una afirmación, más probable es que la creamos. 
                  La repetición crea familiaridad, y la familiaridad se siente como verdad.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200">
                <h4 className="font-semibold text-amber-700 mb-2">Apelación Emocional</h4>
                <p className="text-sm text-slate-600">
                  El contenido que genera emociones fuertes (ira, miedo, indignación) 
                  se comparte más que el contenido neutro o analítico.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-200">
                <h4 className="font-semibold text-emerald-700 mb-2">Autoridad Aparente</h4>
                <p className="text-sm text-slate-600">
                  Aceptamos información de fuentes que "parecen" creíbles, aunque no lo sean. 
                  Un diseño profesional o un título impresionante pueden engañar.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border border-red-200">
                <h4 className="font-semibold text-red-700 mb-2">Pensamiento de Grupo</h4>
                <p className="text-sm text-slate-600">
                  Si "todo el mundo" dice algo, tendemos a aceptarlo. La presión social 
                  puede más que la evidencia individual.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-5 border border-slate-200">
                <h4 className="font-semibold text-slate-700 mb-2">Disonancia Cognitiva</h4>
                <p className="text-sm text-slate-600">
                  Preferimos información que nos evita el malestar de tener que cambiar 
                  nuestras creencias profundas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alfabetización mediática */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Alfabetización Mediática: Defensas Contra la Desinformación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-100 leading-relaxed mb-6">
              La UNESCO define la alfabetización mediática como el conjunto de competencias 
              para usar la información de manera crítica. Es nuestra "vacuna" contra la desinformación.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold text-blue-200 mb-3">Competencias clave</h4>
                <ul className="space-y-2 text-blue-100 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>Evaluar la fiabilidad de las fuentes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>Identificar sesgos y manipulaciones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>Comprender el contexto de producción</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>Verificar antes de compartir</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>Reconocer el papel de los algoritmos</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white/10 rounded-xl p-5">
                <h4 className="font-semibold text-blue-200 mb-3">Preguntas para verificar</h4>
                <ul className="space-y-2 text-blue-100 text-sm">
                  <li className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>¿Cuál es la fuente original?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>¿Está verificada por otros medios?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>¿Qué emociones me genera?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>¿A quién beneficia esta información?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-300 mt-0.5" />
                    <span>¿Hay contexto suficiente?</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <p className="text-blue-200">
                La respuesta a la posverdad no es evitar la información, sino 
                <strong className="text-white"> aprender a navegarla críticamente</strong>.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Síntesis final */}
        <Card className="border-0 shadow-xl bg-slate-800 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <Lightbulb className="w-5 h-5" />
              Síntesis: El Hilo Conductor de la Unidad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 leading-relaxed mb-6">
              A lo largo de esta unidad hemos recorrido un camino que conecta la Atenas clásica 
              con nuestra realidad digital:
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Conocimiento</h4>
                  <p className="text-slate-400 text-sm">
                    Definimos el conocimiento como creencia verdadera justificada, reconociendo 
                    que cada componente plantea problemas filosóficos.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Verdad</h4>
                  <p className="text-slate-400 text-sm">
                    Exploramos cinco posturas ante la verdad, desde el dogmatismo hasta el realismo, 
                    reconociendo que la actitud ante la verdad define nuestra forma de conocer.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Oralidad</h4>
                  <p className="text-slate-400 text-sm">
                    Vimos cómo el paso del mito al logos representa una transformación en la forma 
                    de entender la verdad: de la revelación poética a la argumentación filosófica.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-sm">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Posverdad</h4>
                  <p className="text-slate-400 text-sm">
                    El desafío contemporáneo actualiza el debate antiguo: ¿puede la palabra 
                    producir creencia sin conocimiento? ¿Cómo defendemos la verdad en la era digital?
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl p-5 border border-amber-500/30">
              <p className="text-amber-200 text-center">
                La filosofía que comenzó en el ágora de Atenas sigue siendo relevante: 
                <strong className="text-white"> la defensa de la verdad y el pensamiento crítico 
                es una tarea que nunca termina</strong>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ============================================
// CAPA 6: PRODUCTO FINAL
// ============================================
function ProductoSection() {
  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-3 bg-violet-500/90 text-white border-0">Producto Final</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            "Fabricar una Fake News"
          </h1>
          <p className="text-slate-600 text-lg">
            Un proyecto para comprender la posverdad desde dentro
          </p>
        </div>

        {/* Introducción al proyecto */}
        <Card className="mb-8 border-0 shadow-xl bg-gradient-to-br from-violet-600 to-purple-700 text-white">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <Clapperboard className="w-16 h-16 mx-auto mb-4 text-violet-300" />
              <h2 className="text-2xl font-bold mb-4">La Idea Central</h2>
              <p className="text-xl text-violet-100 max-w-3xl mx-auto leading-relaxed">
                "Solo quien entiende los mecanismos de la manipulación puede desarrollar 
                un pensamiento crítico sólido"
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <p className="text-violet-100 leading-relaxed">
                Este proyecto no consiste en identificar noticias falsas, sino en 
                <strong className="text-white"> analizar filosóficamente por qué resultan creíbles</strong> y 
                qué concepción del conocimiento y de la verdad ponen en juego. Crearás deliberadamente 
                una fake news verosímil para luego analizarla críticamente.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Descripción del trabajo */}
        <Card className="mb-8 border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-5 h-5 text-violet-500" />
              Descripción del Trabajo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-violet-50 rounded-xl p-6 border border-violet-200 mb-6">
              <h4 className="font-semibold text-violet-800 mb-3">Trabajo en grupo (4 personas)</h4>
              <p className="text-slate-700 leading-relaxed mb-4">
                Cada grupo deberá crear una <strong>fake news ficticia</strong>, diseñada para circular 
                plausiblemente en redes sociales o medios digitales actuales.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-medium text-slate-800 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    Formato
                  </h5>
                  <p className="text-sm text-slate-600">
                    Video vertical (móvil) de <strong>1 a 2 minutos</strong>
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-medium text-slate-800 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    Estilo libre
                  </h5>
                  <p className="text-sm text-slate-600">
                    Periódico digital, podcast, influencer, TikTok, YouTube...
                  </p>
                </div>
              </div>
            </div>

            {/* Requisitos importantes */}
            <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mb-6">
              <h4 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Requisitos Importantes
              </h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 mt-1" />
                  <span><strong>No</strong> sobre personas reales cercanas</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 mt-1" />
                  <span><strong>No</strong> sobre problemas de salud reales</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 mt-1" />
                  <span><strong>No</strong> sobre acontecimientos cercanos al aula</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-1" />
                  <span>Indicar <strong>claramente al final</strong> que es contenido ficticio</span>
                </li>
              </ul>
            </div>

            {/* Objetivo */}
            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-200">
              <h4 className="font-semibold text-emerald-800 mb-2">Objetivo</h4>
              <p className="text-slate-700">
                El contenido debe ser <strong>verosímil y persuasivo</strong>, evitando la parodia o el absurdo. 
                Solo así puede analizarse auténticamente la lógica de la posverdad. El objetivo 
                <strong> no es engañar</strong>, sino comprender los mecanismos de la desinformación.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Análisis filosófico obligatorio */}
        <Card className="mb-8 border-0 shadow-xl bg-slate-800 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <FileText className="w-5 h-5" />
              Análisis Filosófico Obligatorio
            </CardTitle>
            <CardDescription className="text-slate-400">
              Junto al video, cada grupo entregará un dossier escrito
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 mb-6">
              En este análisis deberán explicar de manera argumentada los siguientes puntos:
            </p>

            <div className="space-y-4">
              {/* Punto 1 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-emerald-500">
                <h4 className="font-semibold text-emerald-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm">1</span>
                  Tipo de conocimiento aparente
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Qué tipo de conocimiento aparenta ofrecer el mensaje?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Distinguir entre opinión, creencia y falso saber fundamentado.
                </p>
              </div>

              {/* Punto 2 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm">2</span>
                  Concepción de la verdad implícita
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Qué concepción de la verdad está implícita en el contenido?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Relativismo vulgar, escepticismo hacia instituciones, dogmatismo emocional, 
                  negación de hechos verificables... Justificar con ejemplos concretos del mensaje.
                </p>
              </div>

              {/* Punto 3 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-purple-500">
                <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm">3</span>
                  Estrategias de posverdad
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Qué estrategias de posverdad se han utilizado y por qué resultan eficaces?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Apelación emocional, autoridad imprecisa, lenguaje vago o ambiguo, 
                  descontextualización, identidad grupal...
                </p>
              </div>

              {/* Punto 4 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-amber-500">
                <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm">4</span>
                  Lenguaje y retórica
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Cómo se emplea el lenguaje y la retórica?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Analizar palabras clave, adjetivos valorativos, metáforas y recursos persuasivos. 
                  Relacionar con la distinción entre convencer y persuadir.
                </p>
              </div>

              {/* Punto 5 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-red-500">
                <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-sm">5</span>
                  Por qué podría ser creído
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Por qué este contenido podría ser creído?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Identificar las debilidades cognitivas o sociales que explota: desconfianza institucional, 
                  necesidad de certeza, sesgo de confirmación, simplificación de la realidad.
                </p>
              </div>

              {/* Punto 6 */}
              <div className="bg-white/5 rounded-xl p-5 border-l-4 border-teal-500">
                <h4 className="font-semibold text-teal-400 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-sm">6</span>
                  Autocrítica final
                </h4>
                <p className="text-slate-300 text-sm mb-2">
                  ¿Cómo debería desmontarse racionalmente la fake news?
                </p>
                <p className="text-slate-400 text-sm italic">
                  Qué partes son verificables y cuáles no. Qué criterios de verdad permitirían 
                  evaluar el mensaje de forma crítica.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conexión con la unidad */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-violet-600 to-purple-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              ¿Por qué este proyecto?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-violet-100 leading-relaxed mb-6">
              Este proyecto conecta todos los contenidos de la unidad de forma práctica:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <h4 className="font-semibold text-violet-300 mb-2">Conocimiento (JTB)</h4>
                <p className="text-sm text-violet-200">
                  Analizarás qué tipo de "saber" aparenta ofrecer tu fake news y por qué 
                  no es conocimiento genuino.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <h4 className="font-semibold text-violet-300 mb-2">Teorías de la verdad</h4>
                <p className="text-sm text-violet-200">
                  Identificarás qué concepción de la verdad (relativismo, dogmatismo...) 
                  está implícita en tu mensaje.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <h4 className="font-semibold text-violet-300 mb-2">Oralidad y retórica</h4>
                <p className="text-sm text-violet-200">
                  Aplicarás conscientemente los recursos persuasivos que estudiaste en el 
                  debate entre sofistas y filósofos.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <h4 className="font-semibold text-violet-300 mb-2">Posverdad</h4>
                <p className="text-sm text-violet-200">
                  Comprenderás desde dentro los mecanismos de la desinformación que 
                  afectan nuestra sociedad actual.
                </p>
              </div>
            </div>
            <div className="mt-6 bg-white/5 rounded-xl p-4 text-center">
              <p className="text-violet-200">
                <strong className="text-white">El objetivo final:</strong> Desarrollar un pensamiento crítico 
                que te permita navegar la información de forma autónoma y responsable.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
