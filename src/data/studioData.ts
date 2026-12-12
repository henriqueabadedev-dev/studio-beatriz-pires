export const WHATSAPP_URL = 'https://wa.me/message/EESDYD2PYQUJO1';
export const INSTAGRAM_URL =
  'https://www.instagram.com/studiobeatrizpires_?igsh=MXNueTNkeGIyOTN2bw%3D%3D&utm_source=qr';

export type ServiceCategory = 'todos' | 'maquiagem' | 'cabelo';

export interface ServiceItem {
  id: string;
  category: 'maquiagem' | 'cabelo';
  title: string;
  tag: string;
  duration: string;
  description: string;
}

export interface ClientLook {
  id: string;
  title: string;
  category: string;
  occasion: string;
  image: string;
  alt: string;
  summary: string;
  details: {
    pele: string;
    olhos: string;
    cabelo: string;
    duracao: string;
  };
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MARQUEE_ITEMS = [
  'Maquiagem Profissional',
  'Produção de Noivas',
  'Formandas & Gala',
  'Penteados Autorais',
  'Camuflagem de Cicatriz',
  'Corte & Coloração',
  'Tratamentos Capilares',
  'Irecê — Bahia',
];

export const CLIENT_LOOKS: ClientLook[] = [
  {
    id: 'noiva-classica',
    title: 'Noiva Luminosa & Atemporal',
    category: 'Noiva',
    occasion: 'Casamento · Teste + Dia da Noiva',
    image: '/images/client-bride.jpg',
    alt: 'Noiva sorrindo com maquiagem iluminada e coque baixo romântico com pérolas',
    summary:
      'Pele resistente à emoção e às lágrimas, brilho sutil em tons champanhe e coque baixo estruturado para durar toda a celebração.',
    details: {
      pele: 'Blindagem hidratante + acabamento acetinado à prova d’água',
      olhos: 'Esfumado bronze-dourado suave com cílios em tufos naturais',
      cabelo: 'Coque baixo clássico com ondas frontais e pontos de pérola',
      duracao: '14+ horas de fixação confortável',
    },
  },
  {
    id: 'formatura-gala',
    title: 'Formatura & Noite de Gala',
    category: 'Make & Hair',
    occasion: 'Colação & Baile · Produção Completa',
    image: '/images/client-graduation.jpg',
    alt: 'Formanda em vestido esmeralda com maquiagem glam e ondas volumosas',
    summary:
      'Equilíbrio entre presença marcante nas fotos e leveza ao vivo: delineado preciso, contorno suave e ondas Hollywood polidas.',
    details: {
      pele: 'Cobertura média-alta respirável com glow estratégico',
      olhos: 'Delineado esfumado alongado e ponto de luz champanhe',
      cabelo: 'Ondas Hollywood com volume na raiz e brilho espelhado',
      duracao: '12+ horas de pista e flashes',
    },
  },
  {
    id: 'bastidores-cuidado',
    title: 'Atendimento & Acabamento',
    category: 'Experiência',
    occasion: 'Produção Social · Studio Beatriz Pires',
    image: '/images/client-experience.jpg',
    alt: 'Maquiadora aplicando iluminador com pincel leque no rosto da cliente sorridente',
    summary:
      'Cada traço respeita o formato do seu rosto, subtom de pele e estilo pessoal — sem máscaras pesadas ou excessos.',
    details: {
      pele: 'Preparação personalizada conforme o tipo de pele',
      olhos: 'Técnica adaptada ao formato dos olhos e grau de contraste',
      cabelo: 'Harmonização entre penteado, decote e acessórios',
      duracao: 'Atendimento exclusivo com hora marcada',
    },
  },
  {
    id: 'penteado-autoral',
    title: 'Penteado Estruturado & Leve',
    category: 'Penteados',
    occasion: 'Madrinhas, Debutantes & Eventos',
    image: '/images/service-hair.jpg',
    alt: 'Penteado coque baixo sofisticado visto em perfil com mechas soltas',
    summary:
      'Construção limpa sem excesso de fixador rígido: movimento natural, sustentação firme e acabamento impecável em qualquer ângulo.',
    details: {
      pele: 'Integração com maquiagem social ou glam',
      olhos: 'Foco em expressão natural e fotogenia',
      cabelo: 'Coque desconstruído ou polido com proteção térmica',
      duracao: 'Sustentação segura durante todo o evento',
    },
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Escuta & Diagnóstico',
    subtitle: 'Antes do primeiro pincel',
    description:
      'Conversamos sobre a ocasião, o vestido, a iluminação do evento e o nível de cobertura que faz você se reconhecer no espelho.',
  },
  {
    number: '02',
    title: 'Preparação de Pele & Fios',
    subtitle: 'Base de longa duração',
    description:
      'Limpeza, hidratação direcionada e blindagem para a maquiagem não craquelar, além de proteção térmica e texturização dos fios.',
  },
  {
    number: '03',
    title: 'Construção Autoral',
    subtitle: 'Técnica e delicadeza',
    description:
      'Camadas finas de produto, esfumados sem marcação e penteado desenhado em harmonia com o seu perfil e acessórios.',
  },
  {
    number: '04',
    title: 'Acabamento & Confiança',
    subtitle: 'Pronta para viver o momento',
    description:
      'Revisão em luz natural e de estúdio, selagem confortável e orientações simples para você aproveitar a festa sem preocupações.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'make-social',
    category: 'maquiagem',
    title: 'Maquiagem Social & Formatura',
    tag: 'Mais procurado',
    duration: '1h15 · Hora marcada',
    description:
      'Pele luminosa de alta durabilidade, acabamento natural ou glam para formaturas, festas e eventos especiais.',
  },
  {
    id: 'make-noiva',
    category: 'maquiagem',
    title: 'Produção de Noivas & Camuflagem',
    tag: 'Exclusivo',
    duration: 'Teste + Dia da Noiva',
    description:
      'Atendimento personalizado com teste prévio, preparação de pele à prova de emoção e camuflagem delicada de cicatrizes.',
  },
  {
    id: 'penteados',
    category: 'cabelo',
    title: 'Penteados & Styling',
    tag: 'Eventos',
    duration: '1h15 · Sob medida',
    description:
      'Coques clássicos, semi-presos românticos e ondas polidas pensados para harmonizar com o vestido e o rosto.',
  },
  {
    id: 'corte-coloracao',
    category: 'cabelo',
    title: 'Corte, Coloração & Tratamentos',
    tag: 'Cuidados',
    duration: 'Terça a Sábado',
    description:
      'Cortes modernos, iluminação estratégica e protocolos de nutrição e reconstrução para fios saudáveis e com brilho.',
  },
];

export const HIGHLIGHTS = [
  { label: 'Noiva', detail: 'Produção completa & teste' },
  { label: 'Make', detail: 'Social, formatura & camuflagem' },
  { label: 'Penteados', detail: 'Clássicos e contemporâneos' },
  { label: 'Hair & Tratamentos', detail: 'Corte, coloração e brilho' },
];

export const FAQS: FaqItem[] = [
  {
    id: 'antecedencia',
    question: 'Com quanto tempo de antecedência devo agendar?',
    answer:
      'Para formaturas, madrinhas e eventos de fim de semana, recomendamos reservar com 2 a 4 semanas de antecedência. Para noivas, o ideal é garantir a data com 3 a 6 meses.',
  },
  {
    id: 'horarios',
    question: 'Quais são os dias e horários de atendimento?',
    answer:
      'O Studio atende de terça-feira a sábado, sempre com horário marcado pelo WhatsApp (74) 98804-2761, em Irecê - BA.',
  },
  {
    id: 'camuflagem',
    question: 'Vocês fazem camuflagem de cicatrizes ou manchas na maquiagem?',
    answer:
      'Sim! Trabalhamos com técnicas de camuflagem e neutralização de cor para noivas e eventos, mantendo aspecto natural e confortável na pele.',
  },
  {
    id: 'cabelo-make',
    question: 'Posso fazer maquiagem e penteado no mesmo atendimento?',
    answer:
      'Sim, realizamos a produção completa (Make + Hair) no próprio studio para que você saia pronta com praticidade e harmonia visual.',
  },
];
