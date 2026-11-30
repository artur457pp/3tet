export type ServiceIconType = 'scissors' | 'clipper' | 'combo' | 'razor' | 'blade';

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: ServiceIconType;
}

export interface OpeningHour {
  id: string;
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface ShopSettings {
  whatsappNumber: string;
  instagramHandle: string;
  instagramUrl: string;
  addressLine: string;
  neighborhoodCity: string;
  mapQuery: string;
  services: ServiceItem[];
  openingHours: OpeningHour[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Cortes & Degradê' | 'Barba & Navalha' | 'Ambiente';
  subtitle: string;
  imageSrc: string;
  aspectClass: string;
}

export interface BookingFormData {
  name: string;
  serviceId: string;
  date: string;
  time: string;
  notes: string;
}
