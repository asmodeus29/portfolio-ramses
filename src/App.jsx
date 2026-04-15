import { useMemo, useState } from "react";
<main className="min-h-screen bg-red-500 text-white p-10"></main>
export default function RamsesPortfolio() {
  const skills = [
    { name: "Redes y Linux", level: 88 },
    { name: "Python", level: 80 },
    { name: "Gestión de riesgos", level: 84 },
    { name: "SIEM", level: 72 },
    { name: "Wireshark y Nmap", level: 78 },
    { name: "OWASP", level: 74 },
    { name: "ISO/IEC 27001", level: 76 },
    { name: "Seguridad ofensiva", level: 70 },
  ];

  const experience = [
    {
      company: "FÉNIX ADUANAL",
      role: "Encargado de logística / asesor en importaciones y exportaciones",
      period: "Jul 2023 - Actualidad",
      bullets: [
        "Impulso iniciativas internas de cultura de ciberseguridad mediante capacitaciones al personal y comunicación preventiva.",
        "Alerto a jefaturas sobre vulnerabilidades observadas y oportunidades de mejora en procesos y manejo de información.",
        "Apoyo la revisión de políticas y lineamientos internos con enfoque de seguridad, cumplimiento y reducción de riesgos.",
        "Gestiono operaciones logísticas y documentación sensible con orden, trazabilidad y confidencialidad.",
      ],
    },
    {
      company: "EASY BOX506",
      role: "Pedimentador Courier",
      period: "Feb 2023 - Jun 2023",
      bullets: [
        "Gestión documental, seguimiento de procesos y coordinación operativa en entorno de alto volumen.",
        "Experiencia útil para roles donde se requiere orden, atención al detalle y manejo responsable de información.",
      ],
    },
  ];

  const featuredProjects = [
    {
      title: "Capacitación interna en seguridad empresarial",
      tag: "Concientización",
      description:
        "Participación en iniciativas de cultura de seguridad enfocadas en fortalecer buenas prácticas del personal y reducir el riesgo humano.",
    },
    {
      title: "Observación de vulnerabilidades en procesos",
      tag: "Mejora continua",
      description:
        "Análisis preventivo de procesos y lineamientos internos para identificar oportunidades de mejora en seguridad y cumplimiento.",
    },
    {
      title: "Sistema de inventario logístico seguro",
      tag: "Proyecto académico",
      description:
        "Desarrollo de una solución orientada a trazabilidad, control de datos y operación segura en entornos logísticos.",
    },
  ];

  const githubProjects = [
    {
      title: "Automatización de extracción de datos web",
      category: "Automatización / análisis",
      description:
        "Proyecto orientado a la recolección automatizada de información desde fuentes web para práctica técnica, análisis de datos y eficiencia operativa.",
      link: "https://github.com/asmodeus29",
    },
    {
      title: "Diagnóstico básico de puertos y conectividad",
      category: "Redes / diagnóstico",
      description:
        "Práctica enfocada en validación de puertos y fundamentos de conectividad, útil para comprender exposición de servicios y revisión básica de red.",
      link: "https://github.com/asmodeus29",
    },
    {
      title: "Consulta y tratamiento de datos de red",
      category: "Reconocimiento técnico",
      description:
        "Ejercicio académico orientado al procesamiento de información básica de red y automatización de consultas como parte del aprendizaje técnico.",
      link: "https://github.com/asmodeus29",
    },
    {
      title: "Análisis de hashing y uso de diccionarios",
      category: "Laboratorio académico",
      description:
        "Práctica de aprendizaje para comprender conceptos de hashing, diccionarios y fundamentos de seguridad ofensiva dentro de un entorno controlado.",
      link: "https://github.com/asmodeus29",
    },
    {
      title: "Estudio del comportamiento de amenazas",
      category: "Investigación académica",
      description:
        "Ejercicio de estudio orientado a comprender riesgos, impacto y comportamiento general de amenazas como parte de una formación técnica responsable.",
      link: "https://github.com/asmodeus29",
    },
    {
      title: "Evaluación de cultura y conocimientos en ciberseguridad",
      category: "Seguridad organizacional",
      description:
        "Trabajo enfocado en la realización de encuestas y análisis del nivel de conocimiento en ciberseguridad dentro de la empresa para detectar oportunidades de mejora y concientización.",
      link: "https://github.com/asmodeus29",
    },
  ];

  const education = [
    {
      title: "Ingeniería en Ciberseguridad",
      org: "Universidad Fidélitas",
      meta: "En curso · 40% aprobado",
    },
    {
      title: "Especialización en Ciberseguridad",
      org: "ULACIT",
      meta: "2023",
    },
    {
      title: "Técnico Medio en Administración y Operación Aduanera",
      org: "C.T.P. La Carpio",
      meta: "2022",
    },
  ];

  const courses = [
    "Fundamentos de Python 2",
    "Taller DC11506 (PWNEDCR) sobre vulnerabilidades",
    "Formación en ISO/IEC 27001",
    "Ética empresarial",
    "Excel avanzado para empresas",
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  const stats = useMemo(
    () => [
      ["40%", "Carrera aprobada"],
      ["2+ años", "Experiencia operativa"],
      ["Junior", "Enfoque actual"],
    ],
    []
  );

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % githubProjects.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + githubProjects.length) % githubProjects.length);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.08),transparent_30%),linear-gradient(to_bottom,#ffffff,#f8fafc)] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#inicio" className="group">
            <p className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-slate-700">
              Ramsés Chaves
            </p>
            <p className="text-sm text-slate-500">
              Ciberseguridad · Logística · Gestión de riesgos
            </p>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#sobre-mi" className="transition hover:text-slate-950">
              Sobre mí
            </a>
            <a href="#habilidades" className="transition hover:text-slate-950">
              Habilidades
            </a>
            <a href="#experiencia" className="transition hover:text-slate-950">
              Experiencia
            </a>
            <a href="#proyectos" className="transition hover:text-slate-950">
              Proyectos
            </a>
            <a href="#github" className="transition hover:text-slate-950">
              GitHub
            </a>
            <a href="#contacto" className="transition hover:text-slate-950">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-1 text-sm font-medium text-slate-700 shadow-sm">
              Portafolio personal
            </span>

            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl sm:leading-[1.05]">
              Ciberseguridad con enfoque operativo, preventivo y orientado a procesos reales
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Soy estudiante de Ingeniería en Ciberseguridad con experiencia en logística
              aduanera y gestión de información sensible. Mi enfoque combina seguridad,
              procesos y criterio preventivo en entornos reales de operación.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#proyectos"
                className="rounded-xl bg-slate-900 px-6 py-3 font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Ver experiencia y proyectos
              </a>
              <a
                href="#contacto"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
              >
                Contacto
              </a>
              <a
                href="/CV_RamsesChaves.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
              >
                Descargar CV
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
                >
                  <p className="text-2xl font-bold text-slate-950">{value}</p>
                  <p className="mt-1 text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="grid gap-5 lg:pl-4">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)]">
              <img
                src="/ramses-presentando.jpg"
                alt="Ramsés Chaves realizando una presentación profesional"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Resumen
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="text-sm text-slate-500">Ubicación</p>
                  <p className="font-medium text-slate-900">San José, Costa Rica</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Enfoque</p>
                  <p className="font-medium text-slate-900">
                    Ciberseguridad, concientización, análisis y mejora de procesos
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Fortalezas</p>
                  <p className="font-medium text-slate-900">
                    Trazabilidad, prevención, cultura de seguridad y mejora continua
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Contacto</p>
                  <p className="font-medium text-slate-900">ramseschaves080@gmail.com</p>
                  <p className="mt-1 font-medium text-slate-900">6460-3883</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="sobre-mi" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Sobre mí
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
              Seguridad aplicada a procesos reales
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Mi perfil combina experiencia en operaciones logísticas con formación en
              ciberseguridad. He desarrollado criterio para observar vulnerabilidades,
              fortalecer prácticas internas, apoyar revisiones de políticas y promover
              cultura de seguridad dentro del entorno empresarial.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Me interesa crecer en roles donde la seguridad no se quede solo en lo
              técnico, sino que también impacte procesos, personas y continuidad
              operativa.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              [
                "Cultura de seguridad",
                "Capacitación y comunicación preventiva para reducir el riesgo humano.",
              ],
              [
                "Gestión de procesos",
                "Orden, trazabilidad y manejo responsable de información sensible.",
              ],
              [
                "Visión preventiva",
                "Identificación de oportunidades de mejora en seguridad y cumplimiento.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="habilidades"
        className="scroll-mt-24 border-y border-slate-200 bg-slate-50/80"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Habilidades
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
            Conocimientos técnicos relevantes
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">{skill.name}</span>
                  <span className="text-sm font-medium text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-slate-900 to-slate-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Experiencia
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
          Trayectoria relevante
        </h2>

        <div className="mt-10 space-y-6">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.role}`}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-950">{job.role}</h3>
                  <p className="mt-1 text-slate-600">{job.company}</p>
                </div>
                <p className="text-sm text-slate-500">{job.period}</p>
              </div>

              <ul className="mt-6 space-y-3">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 leading-7 text-slate-600">
                    <span className="mt-3 h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        id="proyectos"
        className="scroll-mt-24 border-y border-slate-200 bg-slate-50/80"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Proyectos y enfoque
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
            Proyectos y experiencias que fortalecen mi perfil
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.title}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {project.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="github" className="scroll-mt-24 border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                GitHub
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                Selección de trabajos y prácticas
              </h2>
              <p className="mt-4 max-w-2xl leading-8 text-slate-600">
                Una selección de proyectos, prácticas y trabajos aplicados que reflejan mi
                interés en seguridad, automatización, análisis y cultura organizacional.
              </p>
            </div>
            <a
              href="https://github.com/asmodeus29"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
            >
              Ver perfil de GitHub
            </a>
          </div>

          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {githubProjects[activeSlide].category}
                  </span>
                  <span className="text-sm text-slate-500">Proyecto destacado</span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-slate-950">
                  {githubProjects[activeSlide].title}
                </h3>
                <p className="mt-4 leading-8 text-slate-600">
                  {githubProjects[activeSlide].description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={prevSlide}
                    aria-label="Proyecto anterior"
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-medium text-slate-900 transition hover:bg-slate-50"
                  >
                    Anterior
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Proyecto siguiente"
                    className="rounded-xl bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
                  >
                    Siguiente
                  </button>
                  <a
                    href={githubProjects[activeSlide].link}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-medium text-slate-900 transition hover:bg-slate-50"
                  >
                    Abrir GitHub
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                {githubProjects.map((project, index) => (
                  <button
                    key={project.title}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Ver proyecto ${project.title}`}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      activeSlide === index
                        ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm font-medium">{project.title}</p>
                    <p
                      className={`mt-1 text-sm ${
                        activeSlide === index ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {project.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Formación
            </p>
            <div className="mt-6 space-y-6">
              {education.map((item) => (
                <div key={item.title}>
                  <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-1 text-slate-600">{item.org}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Formación complementaria
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {courses.map((course) => (
                <div key={course} className="rounded-2xl bg-slate-50 px-4 py-4 text-slate-700">
                  {course}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-semibold text-slate-950">Fortalezas profesionales</p>
              <p className="mt-2 leading-7 text-slate-600">
                Comunicación, trabajo en equipo, análisis de procesos, adaptabilidad,
                aprendizaje rápido e inglés intermedio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="scroll-mt-24 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-900 p-8 text-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.6)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Contacto
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              Abierto a nuevas oportunidades
            </h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-300">
              Me interesan oportunidades junior y proyectos colaborativos donde pueda
              seguir creciendo en ciberseguridad, aportando criterio operativo,
              capacidad de análisis y enfoque preventivo.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:ramseschaves080@gmail.com"
                className="rounded-xl bg-white px-5 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
              >
                Enviar correo
              </a>
              <a
                href="https://www.linkedin.com/in/ramses-chaves"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-600 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/asmodeus29"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-600 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Ramsés Chaves. Portafolio profesional.</p>
          <p>Ciberseguridad · Procesos · Mejora continua</p>
        </div>
      </footer>
    </main>
  );
}