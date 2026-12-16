import { useRef, useState } from 'react'

const projects = [
  {
    number: '01',
    title: 'Pulso',
    services: 'Dashboard de analítica',
    stack: ['React', 'TypeScript', 'SVG'],
    kind: 'analytics',
    description: 'Un prototipo de dashboard para consultar visitas, conversiones y fuentes de tráfico en un solo lugar. El objetivo es que un equipo pueda detectar cambios sin recorrer varias pantallas.',
    scope: 'Componentes reutilizables para las métricas, gráficos SVG y una vista adaptable a móvil. El prototipo utiliza datos de muestra.',
  },
  {
    number: '02',
    title: 'Senda',
    services: 'Catálogo web de rutas',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    kind: 'trails',
    description: 'Un concepto de catálogo para descubrir rutas de senderismo. Cada ficha prioriza la distancia, el desnivel y la dificultad para ayudar a elegir un recorrido.',
    scope: 'Tarjetas comparables, estructura semántica y una cuadrícula adaptable. La ficha muestra una vista conceptual, no un planificador de rutas en vivo.',
  },
]

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16'
const mono = 'font-mono text-sm font-medium uppercase tracking-[.045em]'
const email = 'hola@claravidal.design'

function Arrow({ direction = 'diagonal', className = 'size-5' }: { direction?: 'diagonal' | 'down' | 'right' | 'up'; className?: string }) {
  const paths = { diagonal: 'M5 19 19 5M6 5h13v13', down: 'M12 4v16m-6-6 6 6 6-6', right: 'M4 12h16m-6-6 6 6-6 6', up: 'M12 20V4m-6 6 6-6 6 6' }
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}><path d={paths[direction]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function CodeWindow() {
  const lines = [
    <><span className="text-[#d4bbff]">const</span> <span className="text-ink">perfil</span> = {'{'}</>,
    <>  nombre: <span className="text-mint">'Clara Vidal'</span>,</>,
    <>  rol: <span className="text-mint">'Frontend developer'</span>,</>,
    <>  stack: [<span className="text-mint">'React'</span>, <span className="text-mint">'TypeScript'</span>],</>,
    <>  disponible: <span className="text-[#d4bbff]">true</span>,</>,
    <>{'}'};</>,
    null,
    <span className="text-[#9ab6ad]">{'// ¿Construimos algo?'}</span>,
  ]

  return (
    <figure aria-hidden="true" className="min-w-0">
      <div className="relative isolate flex min-h-[310px] items-center overflow-hidden rounded-xl border border-rule bg-[#10211e] bg-[linear-gradient(#294640_1px,transparent_1px),linear-gradient(90deg,#294640_1px,transparent_1px)] bg-[length:28px_28px] px-3 py-9 sm:min-h-[364px] sm:px-8">
        <div className="pointer-events-none absolute -top-32 right-[-6rem] -z-10 size-[26rem] rounded-full bg-[#2a9267]/30 blur-[75px]" />
        <div className="w-full rounded-lg border border-[#36544b] bg-[#0c1715] shadow-[0_22px_55px_#050e0bb0]">
          <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-3 sm:px-4">
            <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#ff9b9b]" /><span className="size-2.5 rounded-full bg-[#f5cd8d]" /><span className="size-2.5 rounded-full bg-mint" /></div>
            <span className="font-mono text-sm text-muted">perfil.ts</span>
            <span className="font-mono text-sm text-mint">{'</>'}</span>
          </div>
          <div className="space-y-1 px-2 py-4 font-mono text-sm leading-relaxed text-[#c3dad3] sm:px-4 sm:py-6">
            {lines.map((line, index) => (
              <div key={index} className="flex min-h-[1.55em] items-start gap-2.5 sm:gap-4">
                <span className="select-none text-[#89a89d]">{String(index + 1).padStart(2, '0')}</span>
                <code className="min-w-0 whitespace-pre-wrap">{line}</code>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-rule px-3 py-2.5 font-mono text-sm text-muted sm:px-4"><span className="text-mint">● main</span><span>TypeScript</span></div>
        </div>
      </div>
      <figcaption className={`${mono} mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-muted`}><span>FIG. 01 / PERFIL</span><span>CLARA VIDAL</span></figcaption>
    </figure>
  )
}

function ProjectPreview({ kind }: { kind: string }) {
  const analytics = kind === 'analytics'
  return (
    <svg aria-hidden="true" viewBox="0 0 600 390" className="h-full w-full transition-transform duration-500 group-hover:scale-[1.035]">
      <rect width="600" height="390" fill={analytics ? '#1b4237' : '#494162'} />
      <path d="M0 96h600M0 292h600M100 0v390M500 0v390" fill="none" stroke={analytics ? '#326351' : '#675b85'} />
      <rect x="64" y="53" width="472" height="295" rx="11" fill="#090e11" opacity=".26" />
      <rect x="57" y="44" width="486" height="294" rx="10" fill={analytics ? '#0f201c' : '#faf5eb'} stroke={analytics ? '#557c6b' : '#ddcfbc'} />
      <path d="M57 77h486" stroke={analytics ? '#35554b' : '#dccfbe'} />
      {[75, 86, 97].map((x) => <circle key={x} cx={x} cy="61" r="3" fill={analytics ? '#80f1bb' : '#786393'} />)}
      {analytics ? <>
        <path d="M150 77v260" stroke="#35554b" />
        <text x="71" y="106" fill="#eff9f5" fontSize="16" fontWeight="700">◈ Pulso</text>
        <rect x="66" y="129" width="76" height="25" rx="4" fill="#24463c" />
        <text x="73" y="146" fill="#80f1bb" fontSize="11">Resumen</text>
        <text x="73" y="176" fill="#b1c7bf" fontSize="11">Audiencia</text>
        <text x="73" y="200" fill="#b1c7bf" fontSize="11">Fuentes</text>
        <text x="170" y="111" fill="#eff9f5" fontSize="21" fontWeight="700">Resumen de tráfico</text>
        {['Visitas', 'Conversión', 'Sesiones'].map((label, index) => <g key={label}>
          <rect x={170 + index * 118} y="127" width="109" height="62" rx="5" fill="#172e27" stroke="#35554b" />
          <text x={181 + index * 118} y="148" fill="#b1c7bf" fontSize="11">{label}</text>
          <text x={181 + index * 118} y="174" fill="#eff9f5" fontSize="22" fontWeight="700">{['24,8 k', '4,2 %', '18,6 k'][index]}</text>
        </g>)}
        <rect x="170" y="202" width="345" height="112" rx="5" fill="#142821" stroke="#35554b" />
        <path d="M182 229h321m-321 24h321m-321 24h321m-321 24h321" stroke="#35554b" />
        <path d="M183 286c20 3 28-22 49-20s36 16 57-4 31-24 51-15 41 10 58-8 27-8 46-9 37-17 59-18v89H183Z" fill="#255844" />
        <path d="M183 286c20 3 28-22 49-20s36 16 57-4 31-24 51-15 41 10 58-8 27-8 46-9 37-17 59-18" fill="none" stroke="#80f1bb" strokeWidth="2.5" />
      </> : <>
        <text x="78" y="107" fill="#243d34" fontSize="18" fontWeight="700">✳ Senda</text>
        <text x="453" y="104" fill="#243d34" fontSize="11">Explorar rutas</text>
        <rect x="78" y="122" width="444" height="141" rx="6" fill="#c9d0c0" />
        <circle cx="428" cy="161" r="24" fill="#f4d89f" />
        <path d="M278 246l97-102 54 60 28-30 64 72v17H278Z" fill="#85a38f" />
        <path d="m220 254 81-44 47 17 54-44 49 49 70-20v51H220Z" fill="#4f7865" />
        <path d="m300 263 83-27 40 11 47-16 51 4v28Z" fill="#295040" />
        <text x="96" y="165" fill="#223a2f" fontSize="11" fontWeight="700">GUÍA DE SENDERISMO</text>
        <text x="96" y="197" fill="#223a2f" fontSize="29" fontWeight="700">Fuera del mapa.</text>
        <rect x="96" y="211" width="104" height="24" rx="3" fill="#234838" />
        <text x="107" y="227" fill="#f5fff8" fontSize="11">Descubrir rutas</text>
        <text x="79" y="285" fill="#243d34" fontSize="13" fontWeight="700">Rutas destacadas</text>
        {['Bosque Alto', 'Valle del Río', 'Mirador Norte'].map((label, index) => <g key={label}>
          <rect x={78 + index * 150} y="293" width="144" height="31" rx="4" fill="#e8e2d4" />
          <text x={88 + index * 150} y="313" fill="#273e34" fontSize="11">{label}</text>
        </g>)}
      </>}
    </svg>
  )
}

function ProjectCard({ project, onOpen }: { project: typeof projects[number]; onOpen: () => void }) {
  return (
    <article>
      <button type="button" onClick={onOpen} aria-haspopup="dialog" className="group block w-full cursor-pointer text-left outline-offset-4">
        <div className="relative aspect-[1.53] overflow-hidden rounded-xl border border-rule">
          <ProjectPreview kind={project.kind} />
          <span className={`${mono} absolute top-3 left-3 grid min-h-8 min-w-9 place-items-center rounded border border-rule bg-paper px-2 text-mint`}>{project.number}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-b border-rule py-4 sm:py-5">
          <div>
            <h3 className="text-[clamp(1.6rem,3vw,2.35rem)] leading-tight font-bold tracking-[-.05em]">{project.title}</h3>
            <p className="mt-1 text-sm text-muted sm:text-base">{project.services}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologías">{project.stack.map((tech) => <li key={tech} className="rounded border border-rule bg-panel px-2 py-0.5 font-mono text-sm text-muted">{tech}</li>)}</ul>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-rule text-mint transition-colors group-hover:border-mint group-hover:bg-mint group-hover:text-paper" aria-hidden="true"><Arrow /></span>
        </div>
      </button>
    </article>
  )
}

export default function App() {
  const [active, setActive] = useState<typeof projects[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  function openProject(project: typeof projects[number]) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setActive(project)
    dialog.current?.showModal()
  }

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-mint focus:p-3 focus:text-paper">Saltar al contenido</a>
      <header id="inicio" className="border-b border-rule">
        <div className={`${shell} flex min-h-[73px] flex-wrap items-center justify-between gap-x-4 gap-y-0`}>
          <a href="#inicio" aria-label="Clara Vidal, inicio" className="flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-[-.07em]">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-md border border-rule bg-panel font-mono text-sm tracking-normal text-mint">{'</>'}</span>
            clara vidal<span className="-ml-2 text-mint">.</span>
          </a>
          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-4 sm:gap-x-8">
            <a href="#proyectos" className="flex min-h-11 items-center text-sm font-medium hover:text-mint">Proyectos</a>
            <a href="#sobre-mi" className="flex min-h-11 items-center text-sm font-medium hover:text-mint">Sobre mí</a>
            <a href="#contacto" className="flex min-h-11 items-center gap-2 rounded-md border border-rule px-3.5 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-paper sm:px-5">Contacto <Arrow className="size-3.5" /></a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className={`${shell} grid items-center gap-10 pt-12 pb-14 sm:pt-15 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:pt-14 lg:pb-13`} aria-labelledby="hero-title">
          <div>
            <p className={`${mono} mb-6 flex items-center gap-2.5 text-mint`}>
              <span aria-hidden="true">//</span> PORTAFOLIO · FRONTEND
            </p>
            <h1 id="hero-title" className="text-[clamp(3rem,7.6vw,7rem)] leading-[.9] font-bold tracking-[-.075em]">
              Desarrollo<br /><span className="text-mint">web frontend.</span>
            </h1>
            <p className="mt-7 max-w-[460px] text-lg leading-[1.5] text-muted sm:text-xl">Hola, soy Clara. Construyo sitios y aplicaciones web con React y TypeScript, con foco en accesibilidad y rendimiento.</p>
            <a href="#proyectos" className="mt-7 inline-flex min-h-[52px] items-center gap-6 rounded-md bg-mint px-5 text-base font-bold text-paper transition-colors hover:bg-ink focus-visible:outline-mint">
              Ver proyectos <Arrow direction="down" className="size-[19px]" />
            </a>
          </div>
          <CodeWindow />
        </section>

        <div className="border-y border-rule bg-panel" aria-label="Stack principal">
          <div className={`${shell} flex min-h-14 flex-wrap items-center justify-center gap-x-4 gap-y-2 py-3 sm:gap-x-8 lg:justify-between`}>
            {['React', 'TypeScript', 'Tailwind CSS', 'HTML semántico'].map((tech, index) => (
              <div className="flex items-center gap-2.5 sm:gap-4" key={tech}><span aria-hidden="true" className="font-mono text-sm text-mint">{`0${index + 1}/`}</span><span className={mono}>{tech}</span></div>
            ))}
          </div>
        </div>

        <section id="proyectos" className={`${shell} scroll-mt-6 pt-14 pb-20 lg:pt-[64px] lg:pb-26`} aria-labelledby="projects-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
            <div>
              <p className={`${mono} mb-2 text-mint`}>01 / PROYECTOS DE MUESTRA</p>
              <h2 id="projects-title" className="text-[clamp(2.65rem,5.55vw,5.2rem)] leading-[.98] font-bold tracking-[-.075em]">Proyectos web<span className="text-mint">.</span></h2>
            </div>
            <span className={`${mono} pb-1 text-muted`}>[ 01 — {String(projects.length).padStart(2, '0')} ]</span>
          </div>
          <div className="grid gap-9 md:grid-cols-2 md:gap-6 lg:gap-8">
            {projects.map((project) => <ProjectCard key={project.number} project={project} onOpen={() => openProject(project)} />)}
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-4 border-y border-rule bg-panel" aria-labelledby="about-title">
          <div className={`${shell} grid gap-10 py-15 sm:py-20 lg:grid-cols-[.9fr_1fr] lg:gap-16`}>
            <div>
              <p className={`${mono} mb-4 text-mint`}>02 / SOBRE MÍ</p>
              <h2 id="about-title" className="max-w-[540px] text-[clamp(2.65rem,5.2vw,5.1rem)] leading-[.96] font-bold tracking-[-.075em]">Cómo trabajo<span className="text-mint">.</span></h2>
            </div>
            <div className="flex flex-col justify-end gap-5">
              <p className="max-w-[550px] text-xl leading-relaxed">Empiezo por definir qué necesita hacer la persona que usa el sitio. A partir de ahí, construyo la interfaz con componentes reutilizables.</p>
              <p className="max-w-[550px] text-lg leading-relaxed text-muted">Reviso los recorridos principales en móvil y con teclado. También cuido el peso de los recursos para que la experiencia funcione bien con conexiones lentas.</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="bg-mint text-paper" aria-labelledby="contact-title">
          <div className={`${shell} py-14 sm:py-20`}>
            <p className={`${mono} mb-5 flex items-center gap-2.5`}><span className="size-2.5 rounded-full bg-paper" aria-hidden="true" />03 / DISPONIBLE PARA COLABORAR</p>
            <div className="flex flex-wrap items-end justify-between gap-7">
              <h2 id="contact-title" className="text-[clamp(3.5rem,9vw,8rem)] leading-[.92] font-bold tracking-[-.08em]">¿Hablamos?</h2>
              <a href={`mailto:${email}`} className="inline-flex min-h-13 items-center justify-between gap-5 rounded-md bg-paper px-5 font-bold text-ink transition-colors hover:bg-[#1f3e35] focus-visible:outline-paper">{email} <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${shell} flex min-h-19 flex-wrap items-center justify-between gap-x-6 py-2`}>
        <p className={mono}>© {new Date().getFullYear()} Clara Vidal</p>
        <a href="#inicio" className={`${mono} inline-flex min-h-11 items-center gap-2 hover:text-mint`}>Volver arriba <Arrow direction="up" className="size-4" /></a>
      </footer>

      <dialog ref={dialog} aria-labelledby="project-title" onClose={() => { setActive(null); opener.current?.focus() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[740px] overflow-auto rounded-xl border border-rule bg-paper text-ink shadow-2xl backdrop:bg-black/75">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-rule bg-paper px-5 py-2 sm:px-8">
          <p className={`${mono} text-mint`}>Proyecto {active?.number} / CONCEPTO</p>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="min-h-11 cursor-pointer px-2 text-sm font-bold hover:text-mint">Cerrar <span aria-hidden="true" className="ml-1 text-lg">×</span></button>
        </div>
        {active && (
          <div className="p-5 sm:p-8">
            <h2 id="project-title" className="text-4xl font-bold tracking-tight sm:text-5xl">{active.title}</h2>
            <p className="mt-2 text-base text-mint">{active.services}</p>
            <div className="mt-5 aspect-[1.53] overflow-hidden rounded-lg"><ProjectPreview kind={active.kind} /></div>
            <p className="mt-5 text-lg">{active.description}</p>
            <p className="mt-3 text-base text-muted"><strong className="text-ink">Alcance:</strong> {active.scope}</p>
            <p className="mt-3 text-base text-muted"><strong className="text-ink">Tecnologías:</strong> {active.stack.join(' · ')}</p>
          </div>
        )}
      </dialog>
    </>
  )
}
