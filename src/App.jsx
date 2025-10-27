import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, ChevronDown, CheckCircle, Star, BookOpen, Briefcase, GraduationCap } from "lucide-react";

const BRAND = {
  name: "KEAM",
  tagline: "Kiz Energy Asset Management",
  primary: "#e2492f",
  secondary: "#636569",
  accent: "#636569",
  light: "#f1f1f1",
  logo: "/Keam_Logos1.jpeg",
  logoAlt: "Logo de KEAM (Kiz Energy Asset Management)",
};

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }}>
    {children}
  </motion.div>
);

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
    <FadeIn>
      <div className="mb-10 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: BRAND.secondary, fontFamily: 'Florisha, serif' }}>{title}</h2>
        {subtitle && <p className="mt-3 text-slate-600 max-w-2xl mx-auto" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>{subtitle}</p>}
        <div className="mt-6 h-[3px] w-16 mx-auto rounded-full" style={{ backgroundColor: BRAND.primary }} />
      </div>
    </FadeIn>
    {children}
  </section>
);

const Navbar = () => (
  <div className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
    <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#inicio" className="flex items-center gap-3 group">
        <img src={BRAND.logo} alt={BRAND.logoAlt} className="h-8" />
      </a>
      <div className="hidden md:flex items-center gap-6 text-sm">
        {[
          { id: "inicio", label: "Inicio" },
          { id: "nosotros", label: "Nosotros" },
          { id: "productos", label: "Productos/Servicios" },
          { id: "casos", label: "Casos de éxito" },
          { id: "educativa", label: "Educativa" },
          { id: "contacto", label: "Contacto" },
        ].map((item) => (
          <a key={item.id} href={`#${item.id}`} className="text-slate-600 hover:text-slate-900 transition">
            {item.label}
          </a>
        ))}
        <a href="#contacto" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white shadow-sm" style={{ background: BRAND.primary }}>
          Cotiza
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <a href="#contacto" className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-lg text-white" style={{ background: BRAND.primary }}>
        Contacto
      </a>
    </nav>
  </div>
);

const Hero = () => (
  <header id="inicio" className="relative overflow-hidden">
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20" style={{ background: BRAND.primary }} />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-10" style={{ background: BRAND.accent }} />
    </div>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-10 items-center">
      <FadeIn>
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs ring-1 ring-slate-200 bg-white/70">
            <Star className="h-3.5 w-3.5" />
            Gestión energética de alto rendimiento
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: 'Florisha, serif' }}>
            Energía, activos y tecnología
            <span className="block" style={{ color: BRAND.primary }}>
              que impulsan resultados.
            </span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-xl" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
            {BRAND.tagline}. Gestión inteligente de activos energéticos con enfoque en rendimiento y sostenibilidad.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="#contacto" className="px-5 py-3 rounded-xl text-white font-medium shadow-sm" style={{ background: BRAND.primary }}>
              Contáctanos
            </a>
            <a href="#casos" className="px-5 py-3 rounded-xl ring-1 ring-slate-200 text-slate-700 bg-white">Casos de éxito</a>
          </div>
          <div className="mt-10 flex items-center gap-2 text-slate-500 text-sm">
            <ChevronDown className="h-4 w-4" /> Desliza para explorar
          </div>
        </div>
      </FadeIn>
      <FadeIn delay={0.1}>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1400&auto=format&fit=crop" alt="Infraestructura energética" className="rounded-2xl shadow-2xl ring-1 ring-black/5" />
        </div>
      </FadeIn>
    </div>
  </header>
);

const Nosotros = () => (
  <Section id="nosotros" title="Nosotros" subtitle="Somos especialistas en la gestión integral de activos energéticos, combinando innovación, tecnología y sostenibilidad.">
    <div className="grid md:grid-cols-2 gap-10">
      <FadeIn>
        <p className="text-slate-600 leading-relaxed" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
          Nuestra misión es optimizar la disponibilidad, eficiencia y vida útil de los activos críticos de nuestros clientes. Aplicamos metodologías EAM y estrategias de digitalización basadas en datos.
        </p>
        <ul className="mt-6 space-y-3">
          {["Monitoreo y mantenimiento predictivo","Análisis de desempeño energético","Optimización de consumo y costos","Gestión de sostenibilidad y normativas"].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5" style={{ color: BRAND.primary }} />
              <span className="text-slate-700">{item}</span>
            </li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn delay={0.1}>
        <img src="https://images.unsplash.com/photo-1581091870632-1c9907e1c8f4?q=80&w=1400&auto=format&fit=crop" alt="Equipo KEAM" className="rounded-2xl ring-1 ring-slate-200" />
      </FadeIn>
    </div>
  </Section>
);

const Productos = () => (
  <Section id="productos" title="Productos / Servicios" subtitle="Soluciones de gestión y optimización energética alineadas a tu estrategia de sostenibilidad.">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { title: "Gestión de activos energéticos (EAM)", desc: "Monitoreo, mantenimiento y trazabilidad integral del ciclo de vida de activos.", icon: <Briefcase className="h-6 w-6" /> },
        { title: "Optimización de consumo y costos", desc: "Auditorías, eficiencia operativa y reducción de pérdidas.", icon: <CheckCircle className="h-6 w-6" /> },
        { title: "Analítica y reporting energético", desc: "KPIs, tableros y alertas para decisiones informadas.", icon: <BookOpen className="h-6 w-6" /> },
        { title: "Integración con SCADA/IoT", desc: "Conexión a sensores, PLCs y plataformas de supervisión.", icon: <Star className="h-6 w-6" /> },
        { title: "Sostenibilidad y cumplimiento", desc: "Estrategias de descarbonización y cumplimiento normativo.", icon: <GraduationCap className="h-6 w-6" /> },
        { title: "Mantenimiento continuo", desc: "Soporte de plataforma, seguridad y evolución guiada por datos.", icon: <CheckCircle className="h-6 w-6" /> },
      ].map((card, i) => (
        <FadeIn delay={i * 0.05} key={card.title}>
          <div className="p-6 rounded-2xl ring-1 ring-slate-200 bg-white hover:shadow-lg transition">
            <div className="h-11 w-11 rounded-xl flex items-center justify-center mb-4" style={{ background: BRAND.primary }}>
              <div className="text-white">{card.icon}</div>
            </div>
            <h3 className="font-semibold text-lg text-slate-800" style={{ fontFamily: 'Florisha, serif' }}>{card.title}</h3>
            <p className="mt-2 text-sm text-slate-600" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>{card.desc}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  </Section>
);

const Casos = () => (
  <Section id="casos" title="Casos de éxito" subtitle="Resultados medibles respaldados por datos reales del sector energético.">
    <div className="grid md:grid-cols-3 gap-6">
      {[1, 2, 3].map((n, i) => (
        <FadeIn delay={i * 0.05} key={n}>
          <article className="rounded-2xl overflow-hidden ring-1 ring-slate-200 bg-white">
            <img src={`https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1400&auto=format&fit=crop`} alt={`Proyecto ${n}`} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-semibold text-slate-800">Proyecto {n} · Sector Energía</h3>
              <p className="mt-2 text-sm text-slate-600">Optimización del sistema EAM con +18% de disponibilidad y -12% en costos de O&M.</p>
              <a href="#" className="mt-3 inline-flex items-center gap-2 text-sm font-medium" style={{ color: BRAND.primary }}>
                Ver estudio de caso <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </FadeIn>
      ))}
    </div>
  </Section>
);

const Educativa = () => (
  <Section id="educativa" title="Educativa" subtitle="Recursos, guías y webinars para potenciar tu gestión energética.">
    <div className="grid md:grid-cols-2 gap-6">
      {[{
        title: "Guía: Buenas prácticas de EAM para empresas de energía",
        type: "Artículo · 12 min",
        desc: "Principios clave para gestionar activos, clasificar criticidad y definir planes de mantenimiento.",
      }, {
        title: "Webinar: Eficiencia energética con datos en tiempo real",
        type: "Video · 48 min",
        desc: "Cómo los dashboards y sensores IoT permiten reducir pérdidas y anticipar fallas.",
      }].map((post, i) => (
        <FadeIn delay={i * 0.05} key={post.title}>
          <div className="p-6 rounded-2xl ring-1 ring-slate-200 bg-white hover:shadow-lg transition">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <GraduationCap className="h-4 w-4" />
              {post.type}
            </div>
            <h3 className="mt-2 font-semibold text-slate-800" style={{ fontFamily: 'Florisha, serif' }}>{post.title}</h3>
            <p className="mt-2 text-sm text-slate-600" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>{post.desc}</p>
            <a href="#" className="mt-3 inline-flex items-center gap-2 text-sm font-medium" style={{ color: BRAND.primary }}>
              Leer más <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </FadeIn>
      ))}
    </div>
  </Section>
);

const Contacto = () => (
  <Section id="contacto" title="Contacto" subtitle="Conecta con nosotros y potencia la gestión energética de tu organización.">
    <div className="grid md:grid-cols-2 gap-10">
      <FadeIn>
        <form onSubmit={(e) => e.preventDefault()} className="p-6 rounded-2xl ring-1 ring-slate-200 bg-white">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-600">Nombre</label>
              <input className="mt-1 w-full rounded-xl ring-1 ring-slate-200 px-3 py-2 focus:outline-none focus:ring-2" style={{"--tw-ring-color": BRAND.primary}} placeholder="Nombre completo" />
            </div>
            <div>
              <label className="text-sm text-slate-600">Email</label>
              <input type="email" className="mt-1 w-full rounded-xl ring-1 ring-slate-200 px-3 py-2 focus:outline-none focus:ring-2" style={{"--tw-ring-color": BRAND.primary}} placeholder="correo@keam.com" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm text-slate-600">Empresa</label>
              <input className="mt-1 w-full rounded-xl ring-1 ring-slate-200 px-3 py-2 focus:outline-none focus:ring-2" style={{"--tw-ring-color": BRAND.primary}} placeholder="Nombre de la empresa" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm text-slate-600">Mensaje</label>
              <textarea rows={5} className="mt-1 w-full rounded-xl ring-1 ring-slate-200 px-3 py-2 focus:outline-none focus:ring-2" style={{"--tw-ring-color": BRAND.primary}} placeholder="Cuéntanos tus necesidades energéticas" />
            </div>
          </div>
          <button type="submit" className="mt-4 w-full py-3 rounded-xl text-white font-medium" style={{ background: BRAND.primary }}>
            Enviar mensaje
          </button>
        </form>
      </FadeIn>
      <FadeIn delay={0.05}>
        <div className="p-6 rounded-2xl ring-1 ring-slate-200 bg-white">
          <h4 className="font-semibold text-slate-800">Información de contacto</h4>
          <ul className="mt-4 space-y-3 text-slate-600">
            <li className="flex items-center gap-3"><Mail className="h-5 w-5" /> contacto@keam.com</li>
            <li className="flex items-center gap-3"><Phone className="h-5 w-5" /> +57 300 602 0053</li>
            <li className="flex items-center gap-3"><MapPin className="h-5 w-5" /> Medellín, Colombia</li>
          </ul>
        </div>
      </FadeIn>
    </div>
  </Section>
);

const Footer = () => (
  <footer className="py-10 border-t border-slate-200 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-slate-500">© {new Date().getFullYear()} {BRAND.name} · Kiz Energy Asset Management. Todos los derechos reservados.</p>
    </div>
  </footer>
);

export default function App() {
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.style.scrollBehavior = "smooth";
    }
    return () => {
      if (typeof window !== "undefined") {
        document.documentElement.style.scrollBehavior = "auto";
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Nosotros />
      <Productos />
      <Casos />
      <Educativa />
      <Contacto />
      <Footer />
    </div>
  );
}
