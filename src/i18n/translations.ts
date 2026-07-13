import type { Locale } from "@/i18n/config";
import { portugueseContent, spanishContent } from "@/i18n/content-translations";

type TranslationTable = Record<string, string>;

const portuguese: TranslationTable = {
  Work: "Projetos",
  About: "Sobre",
  Experience: "Experiência",
  Resume: "Currículo",
  Contact: "Contato",
  "Get in touch": "Entrar em contato",
  "Skip to content": "Ir para o conteúdo",
  "Primary navigation": "Navegação principal",
  "Mobile navigation": "Navegação mobile",
  "Toggle navigation menu": "Abrir ou fechar menu",
  Menu: "Menu",
  Language: "Idioma",
  English: "Inglês",
  Portuguese: "Português",
  Spanish: "Espanhol",
  AI: "IA",
  "opens in a new tab": "abre em uma nova aba",
  "Full-stack product engineer building reliable SaaS products, business systems and AI integrations for companies, startups and remote teams.":
    "Engenheiro de produto full-stack que desenvolve produtos SaaS, sistemas empresariais e integrações com IA para empresas, startups e times remotos.",
  "Full-stack product engineer helping companies and remote teams build reliable SaaS products, business systems and AI integrations.":
    "Engenheiro de produto full-stack que ajuda empresas e times remotos a desenvolver produtos SaaS, sistemas empresariais e integrações com IA confiáveis.",
  "Brazil-based · Remote teams · Selected client work":
    "No Brasil · Times remotos · Projetos selecionados",
  "I build the product, the system and the parts behind it.":
    "Eu construo o produto, o sistema e tudo o que sustenta os dois.",
  "I help companies and remote teams turn operational problems into reliable software. My work spans product thinking, interface, backend, data, integrations and launch.":
    "Ajudo empresas e times remotos a transformar problemas operacionais em software confiável. Meu trabalho passa por produto, interface, backend, dados, integrações e lançamento.",
  "View selected work": "Ver projetos selecionados",
  Product: "Produto",
  Discovery: "Descoberta",
  Workflows: "Fluxos",
  "Business rules": "Regras de negócio",
  Interfaces: "Interfaces",
  Dashboards: "Dashboards",
  Forms: "Formulários",
  Jobs: "Tarefas",
  Reporting: "Relatórios",
  "Product map": "Mapa do produto",
  "Live systems": "Sistemas em produção",
  "Integration layer": "Camada de integrações",
  "AI APIs": "APIs de IA",
  Payments: "Pagamentos",
  Shipping: "Envios",
  Email: "E-mail",
  Cloud: "Nuvem",
  "End-to-end ownership": "Atuação de ponta a ponta",
  "Product thinking, UX, data, APIs and the launch path.":
    "Produto, UX, dados, APIs e o caminho até o lançamento.",
  "5+ real products shipped": "Mais de 5 produtos entregues",
  "2 SaaS products live": "2 produtos SaaS em produção",
  "Product to infrastructure": "Do produto à infraestrutura",
  "Selected work": "Projetos selecionados",
  "Selected Work": "Projetos selecionados",
  "Software built close to the operation.":
    "Software construído perto da operação.",
  "Four products across CRM, gyms, real estate and loyalty, each shaped around how the business actually runs.":
    "Quatro produtos para CRM, academias, mercado imobiliário e fidelidade, todos moldados pela forma como o negócio realmente funciona.",
  "Engineering scope": "Escopo de engenharia",
  "A broader engineering range.": "Uma atuação de engenharia mais ampla.",
  "I can work on the interface, the domain model, the API, the data layer and the launch path without losing product context.":
    "Consigo atuar na interface, no modelo de domínio, na API, na camada de dados e no lançamento sem perder o contexto do produto.",
  "Core stack": "Stack principal",
  "A focused set of tools, used end to end.":
    "Um conjunto objetivo de ferramentas, usado de ponta a ponta.",
  "The stack stays compact on purpose: enough range to own the product from interface to infrastructure, without turning every project into a tooling experiment.":
    "A stack é compacta de propósito: amplitude suficiente para conduzir o produto da interface à infraestrutura, sem transformar cada projeto em um experimento de ferramentas.",
  Build: "Construir",
  Test: "Testar",
  Ship: "Entregar",
  Operate: "Operar",
  "Product mindset": "Visão de produto",
  "I care about what happens after the feature ships.":
    "Eu me importo com o que acontece depois que a funcionalidade entra em produção.",
  "My background in marketing, support and business operations helps me read the room before opening the editor: how people sell, where handoffs break, what managers need to see and what a user will actually tolerate every day.":
    "Minha experiência em marketing, suporte e operações me ajuda a entender o contexto antes de abrir o editor: como as pessoas vendem, onde as transições falham, o que gestores precisam enxergar e o que usuários realmente aceitam no dia a dia.",
  "I do not treat software as a pretty screen in isolation. The value is in the whole loop: the interface, the rules, the data, the integrations, the failure states and the next version.":
    "Não trato software como uma tela bonita isolada. O valor está no ciclo completo: interface, regras, dados, integrações, estados de falha e a próxima versão.",
  "A path through software, support and business work.":
    "Uma trajetória por software, suporte e operações de negócio.",
  "View full experience": "Ver experiência completa",
  "Work together": "Vamos trabalhar juntos",
  "Need an engineer who can take the work from idea to production?":
    "Precisa de um engenheiro que leve o trabalho da ideia à produção?",
  "I am available for remote product engineering roles, contract work and selected custom software projects for companies that value product judgment, full-stack execution and clear communication.":
    "Estou disponível para vagas remotas em engenharia de produto, contratos e projetos selecionados de software sob medida para empresas que valorizam visão de produto, execução full-stack e comunicação clara.",
  "Discuss an opportunity": "Conversar sobre uma oportunidade",
  "View LinkedIn": "Ver LinkedIn",
  "View GitHub": "Ver GitHub",
  "Private source code": "Código-fonte privado",
  "Read case": "Ver estudo de caso",
  "Live product": "Produto em produção",
  Production: "Em produção",
  Beta: "Beta",
  All: "Todos",
  "Project filters": "Filtros de projetos",
  "About Guilherme Fath, a full-stack product engineer based in Brazil.":
    "Sobre Guilherme Fath, engenheiro de produto full-stack no Brasil.",
  "I like software that earns its place in the business.":
    "Eu gosto de software que conquista seu espaço no negócio.",
  "I build SaaS products, business systems and AI integrations for teams that need the product to work beyond the demo.":
    "Desenvolvo produtos SaaS, sistemas empresariais e integrações com IA para times que precisam de um produto que funcione além da demonstração.",
  "Americas-friendly time zones": "Fusos compatíveis com as Américas",
  "Remote teams and selected client work":
    "Times remotos e projetos selecionados para clientes",
  "Full-stack and product engineering": "Engenharia full-stack e de produto",
  "Portrait of Guilherme Fath": "Retrato de Guilherme Fath",
  "Product engineer": "Engenheiro de produto",
  Profile: "Perfil",
  "I am a full-stack product engineer based in Brazil. I build SaaS products, business systems and third-party integrations with a practical bias toward shipping.":
    "Sou engenheiro de produto full-stack no Brasil. Desenvolvo produtos SaaS, sistemas empresariais e integrações com terceiros com foco prático em entregar.",
  "I have delivered more than five products, including two SaaS products live with real users, across CRM, e-commerce, fitness and real estate.":
    "Entreguei mais de cinco produtos, incluindo dois SaaS em produção com usuários reais, nas áreas de CRM, e-commerce, fitness e mercado imobiliário.",
  "My work spans product thinking, UX, frontend, backend, data modeling, APIs, cloud infrastructure and post-launch maintenance.":
    "Meu trabalho passa por estratégia de produto, UX, frontend, backend, modelagem de dados, APIs, infraestrutura em nuvem e manutenção após o lançamento.",
  "Before focusing fully on software engineering, I worked with technical support, marketing and business operations. That background helps me understand users, sales processes and the operational pressure behind a feature request.":
    "Antes de me dedicar totalmente à engenharia de software, trabalhei com suporte técnico, marketing e operações. Essa experiência me ajuda a entender usuários, processos comerciais e a pressão operacional por trás de uma solicitação.",
  "I am open to remote international roles, contract work and selected software projects. The best fit is work where I can understand the operation, make sound product decisions and own the path from implementation to production.":
    "Estou aberto a vagas remotas internacionais, contratos e projetos selecionados de software. O melhor cenário é aquele em que consigo entender a operação, tomar boas decisões de produto e conduzir o caminho da implementação à produção.",
  "How I work": "Como eu trabalho",
  "Understand the operation before drawing the screen.":
    "Entender a operação antes de desenhar a tela.",
  "Prefer clear systems over unnecessary complexity.":
    "Preferir sistemas claros à complexidade desnecessária.",
  "Treat integrations and failure states as part of the product.":
    "Tratar integrações e estados de falha como parte do produto.",
  "Leave decisions clear enough for the next person.":
    "Deixar as decisões claras para a próxima pessoa.",
  "Move fast without making the system fragile.":
    "Avançar rápido sem tornar o sistema frágil.",
  "Explain technical choices in business language.":
    "Explicar escolhas técnicas na linguagem do negócio.",
  "Working across Americas-friendly time zones.":
    "Trabalho em fusos compatíveis com as Américas.",
  "Contact Guilherme Fath about remote product engineering roles, contract work and custom software projects.":
    "Entre em contato com Guilherme Fath para vagas remotas em engenharia de produto, contratos e projetos de software sob medida.",
  "Tell me what you need to build.": "Conte o que você precisa construir.",
  "I work with remote teams and companies on full-stack product engineering, from ongoing roles to focused projects and technical partnerships.":
    "Trabalho com times remotos e empresas em engenharia de produto full-stack, desde posições contínuas até projetos focados e parcerias técnicas.",
  Location: "Localização",
  Timezone: "Fuso horário",
  "Lajeado, Brazil": "Lajeado, Brasil",
  "America/Sao_Paulo · Americas-friendly time zones":
    "America/Sao_Paulo · Fusos compatíveis com as Américas",
  "Hi Guilherme, I found your portfolio and would like to talk about a project or opportunity.":
    "Olá, Guilherme. Encontrei seu portfólio e gostaria de conversar sobre um projeto ou oportunidade.",
  "Project or work opportunity": "Projeto ou oportunidade de trabalho",
  "Contact options": "Opções de contato",
  "Choose the easiest way to start.": "Escolha a forma mais fácil de começar.",
  "Email works best for role details and project briefs. WhatsApp is faster for a first conversation or scheduling. SMS is available as a simple fallback.":
    "O e-mail funciona melhor para detalhes de vagas e briefings de projetos. O WhatsApp é mais rápido para uma primeira conversa ou agendamento. O SMS fica disponível como alternativa simples.",
  "Start on WhatsApp": "Começar pelo WhatsApp",
  "Good for a first hello, scheduling or quick context.":
    "Bom para um primeiro contato, agendamento ou contexto rápido.",
  "Send a professional email": "Enviar um e-mail profissional",
  "Best for role details, project briefs and longer context.":
    "Melhor para detalhes de vagas, briefings e mensagens mais completas.",
  "Send SMS": "Enviar SMS",
  "A direct fallback when WhatsApp is not the right channel.":
    "Uma alternativa direta quando o WhatsApp não for o canal ideal.",
  "Direct email": "E-mail direto",
  Fastest: "Mais rápido",
  "Copy email": "Copiar e-mail",
  "Email to configure": "E-mail a configurar",
  "Email copied to clipboard.": "E-mail copiado.",
  "Set the email in src/content/profile.ts.":
    "Configure o e-mail em src/content/profile.ts.",
  "Selected work, with the business context included.":
    "Projetos selecionados, com o contexto de negócio incluído.",
  "Four products across business management, gyms, real estate and loyalty. The focus is not just the interface, but the system behind it.":
    "Quatro produtos para gestão empresarial, academias, mercado imobiliário e fidelidade. O foco não está apenas na interface, mas no sistema por trás dela.",
  "Additional work": "Outros projetos",
  "More work is being prepared.": "Mais projetos estão sendo preparados.",
  "Smaller tools, internal systems and experiments will be added here when the screenshots and business context are safe to publish.":
    "Ferramentas menores, sistemas internos e experimentos serão adicionados quando as imagens e o contexto de negócio puderem ser publicados com segurança.",
  "Selected SaaS, AI, CRM and vertical software case studies by Guilherme Fath.":
    "Estudos de caso selecionados de SaaS, IA, CRM e software vertical desenvolvidos por Guilherme Fath.",
  "Engineering shaped by real service work.":
    "Engenharia moldada por trabalho real de atendimento.",
  "Before building products, I worked close to users, support requests, sales teams and day-to-day business problems.":
    "Antes de desenvolver produtos, trabalhei perto de usuários, chamados de suporte, times comerciais e problemas reais do dia a dia.",
  "Experience timeline for Guilherme Fath across product engineering, technical support and marketing operations.":
    "Trajetória de Guilherme Fath em engenharia de produto, suporte técnico e operações de marketing.",
  "Full-stack product engineer focused on SaaS, business systems and AI integrations.":
    "Engenheiro de produto full-stack focado em SaaS, sistemas empresariais e integrações com IA.",
  "A web resume built from structured content, with the PDF version available for download.":
    "Um currículo online criado a partir de conteúdo estruturado, com a versão em PDF disponível para baixar.",
  "View web version": "Ver versão online",
  "Selected projects": "Projetos selecionados",
  Stack: "Stack",
  Education: "Formação",
  "Reserved for verified education details when provided.":
    "Espaço reservado para informações de formação após confirmação.",
  "Web resume for Guilherme Fath, full-stack product engineer.":
    "Currículo online de Guilherme Fath, engenheiro de produto full-stack.",
  "PDF coming soon": "PDF em breve",
  "Download resume": "Baixar currículo",
  "Period marked as content to confirm.":
    "Período marcado como conteúdo a confirmar.",
  "Visit product": "Visitar produto",
  "All work": "Todos os projetos",
  Overview: "Visão geral",
  "Business problem": "Problema de negócio",
  "Product approach": "Abordagem de produto",
  "My role": "Minha atuação",
  "Key capabilities": "Principais recursos",
  Architecture: "Arquitetura",
  "Technical decisions": "Decisões técnicas",
  "Challenges and trade-offs": "Desafios e decisões de compromisso",
  "Production and operations": "Produção e operação",
  "What I learned": "O que aprendi",
  "Next project": "Próximo projeto",
  "Read next case": "Ver próximo estudo",
  "Case index": "Índice do estudo",
  "Case study sections": "Seções do estudo de caso",
  "system view": "visão do sistema",
  "Project not found": "Projeto não encontrado",
  "product interface": "interface do produto",
  ...portugueseContent,
};

const spanish: TranslationTable = {
  Work: "Proyectos",
  About: "Sobre mí",
  Experience: "Experiencia",
  Resume: "Currículum",
  Contact: "Contacto",
  "Get in touch": "Contactar",
  "Skip to content": "Ir al contenido",
  "Primary navigation": "Navegación principal",
  "Mobile navigation": "Navegación móvil",
  "Toggle navigation menu": "Abrir o cerrar menú",
  Menu: "Menú",
  Language: "Idioma",
  English: "Inglés",
  Portuguese: "Portugués",
  Spanish: "Español",
  AI: "IA",
  "opens in a new tab": "se abre en una pestaña nueva",
  "Full-stack product engineer building reliable SaaS products, business systems and AI integrations for companies, startups and remote teams.":
    "Ingeniero de producto full-stack que desarrolla productos SaaS, sistemas empresariales e integraciones con IA para empresas, startups y equipos remotos.",
  "Full-stack product engineer helping companies and remote teams build reliable SaaS products, business systems and AI integrations.":
    "Ingeniero de producto full-stack que ayuda a empresas y equipos remotos a desarrollar productos SaaS, sistemas empresariales e integraciones con IA confiables.",
  "Brazil-based · Remote teams · Selected client work":
    "Desde Brasil · Equipos remotos · Proyectos seleccionados",
  "I build the product, the system and the parts behind it.":
    "Construyo el producto, el sistema y todo lo que los sostiene.",
  "I help companies and remote teams turn operational problems into reliable software. My work spans product thinking, interface, backend, data, integrations and launch.":
    "Ayudo a empresas y equipos remotos a convertir problemas operativos en software confiable. Mi trabajo abarca producto, interfaz, backend, datos, integraciones y lanzamiento.",
  "View selected work": "Ver proyectos seleccionados",
  Product: "Producto",
  Discovery: "Descubrimiento",
  Workflows: "Flujos",
  "Business rules": "Reglas de negocio",
  Interfaces: "Interfaces",
  Dashboards: "Paneles",
  Forms: "Formularios",
  Jobs: "Tareas",
  Reporting: "Informes",
  "Product map": "Mapa del producto",
  "Live systems": "Sistemas en producción",
  "Integration layer": "Capa de integraciones",
  "AI APIs": "APIs de IA",
  Payments: "Pagos",
  Shipping: "Envíos",
  Email: "Correo",
  Cloud: "Nube",
  "End-to-end ownership": "Responsabilidad de principio a fin",
  "Product thinking, UX, data, APIs and the launch path.":
    "Producto, UX, datos, APIs y el camino hasta el lanzamiento.",
  "5+ real products shipped": "Más de 5 productos entregados",
  "2 SaaS products live": "2 productos SaaS en producción",
  "Product to infrastructure": "Del producto a la infraestructura",
  "Selected work": "Proyectos seleccionados",
  "Selected Work": "Proyectos seleccionados",
  "Software built close to the operation.":
    "Software construido cerca de la operación.",
  "Four products across CRM, gyms, real estate and loyalty, each shaped around how the business actually runs.":
    "Cuatro productos para CRM, gimnasios, bienes raíces y fidelización, diseñados según el funcionamiento real de cada negocio.",
  "Engineering scope": "Alcance de ingeniería",
  "A broader engineering range.": "Una capacidad de ingeniería más amplia.",
  "I can work on the interface, the domain model, the API, the data layer and the launch path without losing product context.":
    "Puedo trabajar en la interfaz, el modelo de dominio, la API, la capa de datos y el lanzamiento sin perder el contexto del producto.",
  "Core stack": "Stack principal",
  "A focused set of tools, used end to end.":
    "Un conjunto enfocado de herramientas, usado de principio a fin.",
  "The stack stays compact on purpose: enough range to own the product from interface to infrastructure, without turning every project into a tooling experiment.":
    "El stack se mantiene compacto a propósito: suficiente amplitud para llevar el producto desde la interfaz hasta la infraestructura, sin convertir cada proyecto en un experimento de herramientas.",
  Build: "Construir",
  Test: "Probar",
  Ship: "Entregar",
  Operate: "Operar",
  "Product mindset": "Mentalidad de producto",
  "I care about what happens after the feature ships.":
    "Me importa lo que ocurre después de que la funcionalidad llega a producción.",
  "My background in marketing, support and business operations helps me read the room before opening the editor: how people sell, where handoffs break, what managers need to see and what a user will actually tolerate every day.":
    "Mi experiencia en marketing, soporte y operaciones me ayuda a entender el contexto antes de abrir el editor: cómo vende la gente, dónde fallan los traspasos, qué necesitan ver los responsables y qué acepta realmente un usuario cada día.",
  "I do not treat software as a pretty screen in isolation. The value is in the whole loop: the interface, the rules, the data, the integrations, the failure states and the next version.":
    "No trato el software como una pantalla bonita aislada. El valor está en el ciclo completo: interfaz, reglas, datos, integraciones, estados de error y la siguiente versión.",
  "A path through software, support and business work.":
    "Una trayectoria por software, soporte y operaciones de negocio.",
  "View full experience": "Ver experiencia completa",
  "Work together": "Trabajemos juntos",
  "Need an engineer who can take the work from idea to production?":
    "¿Necesitas un ingeniero que lleve el trabajo desde la idea hasta producción?",
  "I am available for remote product engineering roles, contract work and selected custom software projects for companies that value product judgment, full-stack execution and clear communication.":
    "Estoy disponible para puestos remotos de ingeniería de producto, contratos y proyectos seleccionados de software a medida para empresas que valoran el criterio de producto, la ejecución full-stack y la comunicación clara.",
  "Discuss an opportunity": "Hablar sobre una oportunidad",
  "View LinkedIn": "Ver LinkedIn",
  "View GitHub": "Ver GitHub",
  "Private source code": "Código fuente privado",
  "Read case": "Ver caso de estudio",
  "Live product": "Producto en producción",
  Production: "En producción",
  Beta: "Beta",
  All: "Todos",
  "Project filters": "Filtros de proyectos",
  "About Guilherme Fath, a full-stack product engineer based in Brazil.":
    "Sobre Guilherme Fath, ingeniero de producto full-stack en Brasil.",
  "I like software that earns its place in the business.":
    "Me gusta el software que se gana su lugar en el negocio.",
  "I build SaaS products, business systems and AI integrations for teams that need the product to work beyond the demo.":
    "Desarrollo productos SaaS, sistemas empresariales e integraciones con IA para equipos que necesitan que el producto funcione más allá de la demostración.",
  "Americas-friendly time zones": "Horarios compatibles con América",
  "Remote teams and selected client work":
    "Equipos remotos y proyectos seleccionados para clientes",
  "Full-stack and product engineering": "Ingeniería full-stack y de producto",
  "Portrait of Guilherme Fath": "Retrato de Guilherme Fath",
  "Product engineer": "Ingeniero de producto",
  Profile: "Perfil",
  "I am a full-stack product engineer based in Brazil. I build SaaS products, business systems and third-party integrations with a practical bias toward shipping.":
    "Soy ingeniero de producto full-stack en Brasil. Desarrollo productos SaaS, sistemas empresariales e integraciones con terceros con un enfoque práctico en entregar.",
  "I have delivered more than five products, including two SaaS products live with real users, across CRM, e-commerce, fitness and real estate.":
    "He entregado más de cinco productos, incluidos dos SaaS en producción con usuarios reales, en CRM, comercio electrónico, fitness y bienes raíces.",
  "My work spans product thinking, UX, frontend, backend, data modeling, APIs, cloud infrastructure and post-launch maintenance.":
    "Mi trabajo abarca estrategia de producto, UX, frontend, backend, modelado de datos, APIs, infraestructura en la nube y mantenimiento después del lanzamiento.",
  "Before focusing fully on software engineering, I worked with technical support, marketing and business operations. That background helps me understand users, sales processes and the operational pressure behind a feature request.":
    "Antes de dedicarme por completo a la ingeniería de software, trabajé con soporte técnico, marketing y operaciones. Esa experiencia me ayuda a entender a los usuarios, los procesos comerciales y la presión operativa detrás de una solicitud.",
  "I am open to remote international roles, contract work and selected software projects. The best fit is work where I can understand the operation, make sound product decisions and own the path from implementation to production.":
    "Estoy abierto a puestos remotos internacionales, contratos y proyectos seleccionados de software. El mejor encaje es un trabajo en el que pueda entender la operación, tomar buenas decisiones de producto y conducir el camino desde la implementación hasta producción.",
  "How I work": "Cómo trabajo",
  "Understand the operation before drawing the screen.":
    "Entender la operación antes de diseñar la pantalla.",
  "Prefer clear systems over unnecessary complexity.":
    "Preferir sistemas claros antes que complejidad innecesaria.",
  "Treat integrations and failure states as part of the product.":
    "Tratar las integraciones y los estados de error como parte del producto.",
  "Leave decisions clear enough for the next person.":
    "Dejar las decisiones claras para la siguiente persona.",
  "Move fast without making the system fragile.":
    "Avanzar rápido sin volver frágil el sistema.",
  "Explain technical choices in business language.":
    "Explicar las decisiones técnicas en el lenguaje del negocio.",
  "Working across Americas-friendly time zones.":
    "Trabajo en horarios compatibles con América.",
  "Contact Guilherme Fath about remote product engineering roles, contract work and custom software projects.":
    "Contacta a Guilherme Fath para puestos remotos de ingeniería de producto, contratos y proyectos de software a medida.",
  "Tell me what you need to build.": "Cuéntame qué necesitas construir.",
  "I work with remote teams and companies on full-stack product engineering, from ongoing roles to focused projects and technical partnerships.":
    "Trabajo con equipos remotos y empresas en ingeniería de producto full-stack, desde puestos continuos hasta proyectos enfocados y alianzas técnicas.",
  Location: "Ubicación",
  Timezone: "Zona horaria",
  "Lajeado, Brazil": "Lajeado, Brasil",
  "America/Sao_Paulo · Americas-friendly time zones":
    "America/Sao_Paulo · Horarios compatibles con América",
  "Hi Guilherme, I found your portfolio and would like to talk about a project or opportunity.":
    "Hola, Guilherme. Encontré tu portafolio y me gustaría hablar sobre un proyecto u oportunidad.",
  "Project or work opportunity": "Proyecto u oportunidad laboral",
  "Contact options": "Opciones de contacto",
  "Choose the easiest way to start.": "Elige la forma más fácil de empezar.",
  "Email works best for role details and project briefs. WhatsApp is faster for a first conversation or scheduling. SMS is available as a simple fallback.":
    "El correo funciona mejor para detalles de puestos y briefs de proyectos. WhatsApp es más rápido para una primera conversación o para coordinar. El SMS queda disponible como alternativa sencilla.",
  "Start on WhatsApp": "Empezar por WhatsApp",
  "Good for a first hello, scheduling or quick context.":
    "Ideal para un primer contacto, coordinar o compartir contexto rápido.",
  "Send a professional email": "Enviar un correo profesional",
  "Best for role details, project briefs and longer context.":
    "Mejor para detalles de puestos, briefs y mensajes más completos.",
  "Send SMS": "Enviar SMS",
  "A direct fallback when WhatsApp is not the right channel.":
    "Una alternativa directa cuando WhatsApp no sea el canal adecuado.",
  "Direct email": "Correo directo",
  Fastest: "Más rápido",
  "Copy email": "Copiar correo",
  "Email to configure": "Correo por configurar",
  "Email copied to clipboard.": "Correo copiado.",
  "Set the email in src/content/profile.ts.":
    "Configura el correo en src/content/profile.ts.",
  "Selected work, with the business context included.":
    "Proyectos seleccionados, con el contexto de negocio incluido.",
  "Four products across business management, gyms, real estate and loyalty. The focus is not just the interface, but the system behind it.":
    "Cuatro productos para gestión empresarial, gimnasios, bienes raíces y fidelización. El foco no está solo en la interfaz, sino en el sistema que la sostiene.",
  "Additional work": "Otros proyectos",
  "More work is being prepared.": "Hay más proyectos en preparación.",
  "Smaller tools, internal systems and experiments will be added here when the screenshots and business context are safe to publish.":
    "Se agregarán herramientas menores, sistemas internos y experimentos cuando las imágenes y el contexto de negocio se puedan publicar de forma segura.",
  "Selected SaaS, AI, CRM and vertical software case studies by Guilherme Fath.":
    "Casos de estudio seleccionados de SaaS, IA, CRM y software vertical desarrollados por Guilherme Fath.",
  "Engineering shaped by real service work.":
    "Ingeniería formada por trabajo real de atención y servicio.",
  "Before building products, I worked close to users, support requests, sales teams and day-to-day business problems.":
    "Antes de desarrollar productos, trabajé cerca de usuarios, solicitudes de soporte, equipos comerciales y problemas reales del día a día.",
  "Experience timeline for Guilherme Fath across product engineering, technical support and marketing operations.":
    "Trayectoria de Guilherme Fath en ingeniería de producto, soporte técnico y operaciones de marketing.",
  "Full-stack product engineer focused on SaaS, business systems and AI integrations.":
    "Ingeniero de producto full-stack enfocado en SaaS, sistemas empresariales e integraciones con IA.",
  "A web resume built from structured content, with the PDF version available for download.":
    "Un currículum web creado a partir de contenido estructurado, con la versión PDF disponible para descargar.",
  "View web version": "Ver versión web",
  "Selected projects": "Proyectos seleccionados",
  Stack: "Stack",
  Education: "Formación",
  "Reserved for verified education details when provided.":
    "Espacio reservado para información de formación una vez verificada.",
  "Web resume for Guilherme Fath, full-stack product engineer.":
    "Currículum web de Guilherme Fath, ingeniero de producto full-stack.",
  "PDF coming soon": "PDF próximamente",
  "Download resume": "Descargar currículum",
  "Period marked as content to confirm.":
    "Período marcado como contenido pendiente de confirmar.",
  "Visit product": "Visitar producto",
  "All work": "Todos los proyectos",
  Overview: "Resumen",
  "Business problem": "Problema de negocio",
  "Product approach": "Enfoque de producto",
  "My role": "Mi función",
  "Key capabilities": "Funciones principales",
  Architecture: "Arquitectura",
  "Technical decisions": "Decisiones técnicas",
  "Challenges and trade-offs": "Desafíos y compromisos",
  "Production and operations": "Producción y operación",
  "What I learned": "Lo que aprendí",
  "Next project": "Siguiente proyecto",
  "Read next case": "Ver siguiente caso",
  "Case index": "Índice del caso",
  "Case study sections": "Secciones del caso de estudio",
  "system view": "vista del sistema",
  "Project not found": "Proyecto no encontrado",
  "product interface": "interfaz del producto",
  ...spanishContent,
};

const tables: Record<Exclude<Locale, "en">, TranslationTable> = {
  pt: portuguese,
  es: spanish,
};

export function translate(locale: Locale, value: string): string {
  if (locale === "en") return value;
  return tables[locale][value] ?? value;
}

export function localizeContent<T>(locale: Locale, value: T): T {
  if (locale === "en") return value;
  if (typeof value === "string") return translate(locale, value) as T;

  if (Array.isArray(value)) {
    return value.map((item) => localizeContent(locale, item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        localizeContent(locale, item),
      ]),
    ) as T;
  }

  return value;
}
