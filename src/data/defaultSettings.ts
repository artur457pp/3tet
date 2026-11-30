import type { GalleryItem, ShopSettings } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_barber_craft_1796057153667.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_barbershop_lounge_1796057154213.jpg';

export const DEFAULT_SETTINGS: ShopSettings = {
  whatsappNumber: '5539489234',
  instagramHandle: '@chadodogbarber',
  instagramUrl: 'https://www.instagram.com/chadodogbarber/',
  addressLine: 'Av. Júlio de Castilhos, 2140 – Centro',
  neighborhoodCity: 'Caxias do Sul, RS · CEP 95010-002',
  mapQuery: 'Av. Júlio de Castilhos, 2140, Centro, Caxias do Sul - RS',
  services: [
    {
      id: 'corte-masculino',
      code: '01',
      name: 'Corte Masculino',
      description:
        'Corte social ou moderno na tesoura e máquina, lavado e finalizado com pomada de alta fixação.',
      duration: '40 min',
      price: 55,
      icon: 'scissors',
    },
    {
      id: 'degrade-fade',
      code: '02',
      name: 'Degradê (Fade)',
      description:
        'Transição milimétrica na navalha ou shaver (low, mid ou high fade) com acabamento impecável.',
      duration: '45 min',
      price: 60,
      icon: 'clipper',
    },
    {
      id: 'corte-barba',
      code: '03',
      name: 'Corte + Barba',
      description:
        'Experiência completa unindo corte personalizado e barboterapia com toalha quente e navalha.',
      duration: '1h 15min',
      price: 95,
      icon: 'combo',
    },
    {
      id: 'barba-completa',
      code: '04',
      name: 'Barba Completa',
      description:
        'Alinhamento geométrico, toalha quente aromatizada, esfoliação leve, óleo hidratante e pós-barba.',
      duration: '35 min',
      price: 45,
      icon: 'razor',
    },
    {
      id: 'sobrancelha',
      code: '05',
      name: 'Sobrancelha',
      description:
        'Limpeza e alinhamento natural na navalha e pinça preservando o desenho masculino do rosto.',
      duration: '15 min',
      price: 20,
      icon: 'blade',
    },
  ],
  openingHours: [
    { id: 'ter-sex', days: 'Terça a Sexta', hours: '09:00 – 20:00' },
    { id: 'sab', days: 'Sábado', hours: '08:30 – 18:00' },
    { id: 'dom-seg', days: 'Domingo e Segunda', hours: 'Fechado', isClosed: true },
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'skin-fade',
    title: 'Low Skin Fade & Textura',
    category: 'Cortes & Degradê',
    subtitle: 'Transição limpa na shaver com topo texturizado na tesoura.',
    imageSrc: '/src/assets/images/gallery_skin_fade_1796057153971.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'beard-sculpt',
    title: 'Barboterapia na Navalha',
    category: 'Barba & Navalha',
    subtitle: 'Contorno preciso com toalha quente e acabamento profissional.',
    imageSrc: '/src/assets/images/gallery_beard_sculpt_1796057154756.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'classic-taper',
    title: 'Taper Fade Contemporâneo',
    category: 'Cortes & Degradê',
    subtitle: 'Volume equilibrado e acabamento discreto nas têmporas e nuca.',
    imageSrc: '/src/assets/images/gallery_classic_taper_1796057154481.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'precision-craft',
    title: 'Execução de Alto Padrão',
    category: 'Cortes & Degradê',
    subtitle: 'Foco absoluto em simetria, caimento e visagismo masculino.',
    imageSrc: '/src/assets/images/hero_barber_craft_1796057153667.jpg',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'razor-tools',
    title: 'Arsenal de Precisão',
    category: 'Barba & Navalha',
    subtitle: 'Lâminas esterilizadas, aço japonês e equipamentos calibrados.',
    imageSrc: '/src/assets/images/gallery_razor_tools_1796057155681.jpg',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'studio-lounge',
    title: 'Ambiente Urbano Premium',
    category: 'Ambiente',
    subtitle: 'Conforto, iluminação arquitetônica e atendimento exclusivo em Caxias do Sul.',
    imageSrc: '/src/assets/images/about_barbershop_lounge_1796057154213.jpg',
    aspectClass: 'aspect-[4/3]',
  },
];

export const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '13:30',
  '14:30',
  '15:30',
  '16:30',
  '17:30',
  '18:30',
  '19:15',
];
