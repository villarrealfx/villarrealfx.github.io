export const site = {
  title: "Portafolio Digital — Arquitectura del Computador",
  shortTitle: "Portafolio Digital",
  description:
    "Portafolio académico de Carlos Villarreal para la unidad curricular Arquitectura del Computador de la UNETI: tres actividades de laboratorio, su evidencia y una reflexión individual por actividad.",
  claim: "Evidencia de cómo aprendo",
  lastUpdated: "2026-12-21",
  author: {
    name: "Carlos Villarreal",
    role: "Científico de Datos",
    affiliation: "Estudiante de Ingeniería en Informática · UNETI",
    email: "villarreal.fx@gmail.com",
    github: "https://github.com/villarrealfx",
    linkedin: "https://www.linkedin.com/in/carlos-villarreal-paredes/",
    photoAlt:
      "Retrato profesional de Carlos Villarreal con traje oscuro, camisa blanca y corbata roja, sonriendo con los brazos cruzados en una oficina.",
  },
  institution: {
    name: "Universidad Nacional Experimental de las Telecomunicaciones e Informática",
    acronym: "UNETI",
    program: "PNF en Ingeniería en Informática",
  },
  course: {
    name: "Arquitectura del Computador",
    code: "AC-2026-2",
    period: "2026-2",
    description:
      "Tres actividades de laboratorio documentadas como evidencia del proceso de aprendizaje.",
  },
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/villarrealfx",
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/carlos-villarreal-paredes/",
      icon: "linkedin",
    },
    {
      label: "Correo",
      url: "mailto:villarreal.fx@gmail.com",
      icon: "mail",
    },
  ],
  education: [
    {
      title: "Ingeniería en Informática",
      institution: "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
      status: "En curso",
      description:
        "Formación universitaria en la que se inscribe la unidad curricular Arquitectura del Computador.",
    },
    {
      title: "Ciencia de Datos",
      institution: "Henry",
      status: "Formación intensiva",
      description:
        "Programa teórico-práctico de más de 700 horas, orientado a análisis, modelado y gestión de datos.",
    },
    {
      title: "Técnico Superior en Mantenimiento, Mención Equipos Eléctricos",
      institution: "Instituto Universitario de Tecnología del Estado Trujillo (IUTET) · Trujillo, Venezuela",
      status: "Finalizada",
      description:
        "Formación técnica finalizada hace aproximadamente 35 años; una base de mantenimiento y equipos eléctricos.",
    },
  ],
  courses: [
    {
      title: "SQL",
      institution: "Formación de especialización",
      status: "En curso",
      description:
        "Consultas, modelado y análisis de datos relacionales.",
    },
    {
      title: "Pandas",
      institution: "Formación de especialización",
      status: "En curso",
      description:
        "Manipulación, limpieza y análisis de datos con Python.",
    },
    {
      title: "Deep Data",
      institution: "Formación de especialización",
      status: "En curso",
      description:
        "Profundización en almacenamiento, procesamiento y exploración de grandes volúmenes de datos.",
    },
  ],
  projects: [
    {
      title: "RAG para manuales técnicos",
      slug: "rag-pdfs-docker",
      description:
        "Sistema de recuperación aumentada por generación que consulta manuales técnicos en PDF con modelos de lenguaje.",
      tags: ["Python", "LLM", "RAG", "Docker"],
      url: "https://github.com/villarrealfx/RAG-pdfs-docker",
    },
    {
      title: "Pipeline de electricidad EIA",
      slug: "eia-electricity-pipeline",
      description:
        "Pipeline automático que extrae datos de la EIA, los almacena en un data lake, los transforma y los carga en un data warehouse para su visualización.",
      tags: ["Data Engineering", "ETL", "SQL", "Dashboards"],
      url: "https://github.com/villarrealfx/eia-electricity-pipeline",
    },
    {
      title: "Monitor de UPS",
      slug: "ups-monitor",
      description:
        "Aplicación para supervisar cambios de estado y parámetros de sistemas UPS.",
      tags: ["Python", "Monitoreo", "Datos"],
      url: "https://github.com/villarrealfx/ups_monitor",
    },
    {
      title: "Analítica de criptomonedas",
      slug: "pi-data-analytics",
      description:
        "Proyecto de analítica de datos centrado en la evaluación de criptomonedas.",
      tags: ["Data Analytics", "Visualización"],
      url: "https://github.com/villarrealfx/PI-Data-Analytics",
    },
  ],
  skills: [
    {
      label: "Datos y programación",
      items: ["Python", "SQL", "Pandas", "Machine Learning", "Big Data"],
    },
    {
      label: "Herramientas",
      items: ["Power BI", "Docker", "Git", "Linux"],
    },
    {
      label: "En formación",
      items: ["Arquitectura del Computador", "Data Engineering"],
    },
  ],
  nav: [
    { label: "Inicio", href: "/" },
    { label: "Autor", href: "/autor/" },
    { label: "Trabajos", href: "/trabajos/" },
  ],
} as const;

export type ActivityStatus = "published" | "draft";
