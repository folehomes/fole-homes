// Local copy of shared types for web build (keeps imports simple)
export type PropertyType = 'apartment' | 'house' | 'villa' | 'land' | 'commercial';
export type ListingType = 'sale' | 'rent';
export type Country = 'Albania' | 'Kosovo';

export interface Location {
  city: string;
  area: string;
  country: Country;
}

export interface Agent {
  name: string;
  phone: string;
  agency?: string;
}

export interface Listing {
  id: string;
  title: string;
  titleEn: string;
  price: number;
  currency: 'EUR';
  listingType: ListingType;
  propertyType: PropertyType;
  location: Location;
  bedrooms: number;
  bathrooms: number;
  size: number;
  description: string;
  descriptionEn: string;
  features: string[];
  images: string[];
  agent: Agent;
  postedAt: string;
  lat: number;
  lng: number;
}

const img = (id: number) => `https://picsum.photos/id/${id}/1200/800`;

export const listings: Listing[] = [
  { id: 'pr-001', title: 'Apartament modern 2+1 në Bllok, Tiranë', titleEn: 'Modern 2+1 Apartment in Blloku, Tirana', price: 165000, currency: 'EUR', listingType: 'sale', propertyType: 'apartment', location: { city: 'Tirana', area: 'Blloku', country: 'Albania' }, bedrooms: 2, bathrooms: 2, size: 92, description: 'Apartament i ri me pamje të shkëlqyer nga Blloku. Kuzhinë e pajisur plotësisht, ballkon i madh dhe parkim.', descriptionEn: 'Brand new apartment with stunning views in the heart of Blloku. Fully equipped kitchen, large balcony.', features: ['Balcon', 'Kuzhinë e pajisur', 'Kondicioner', 'Parkim'], images: [img(1015), img(160)], agent: { name: 'Arben Hoxha', phone: '+355 69 123 4567', agency: 'Fole Homes' }, postedAt: '2026-06-20T10:15:00Z', lat: 41.3215, lng: 19.8136 },
  { id: 'pr-002', title: 'Shtëpi me 4 dhoma në Kodër-Kamëz', titleEn: '4 Bedroom House in Kodër-Kamëz', price: 245000, currency: 'EUR', listingType: 'sale', propertyType: 'house', location: { city: 'Tirana', area: 'Kodër-Kamëz', country: 'Albania' }, bedrooms: 4, bathrooms: 3, size: 210, description: 'Shtëpi e madhe familjare me kopsht privat dhe garazh.', descriptionEn: 'Spacious family home with private garden and garage.', features: ['Kopsht', 'Garazh', 'Kamin'], images: [img(251), img(1005)], agent: { name: 'Mirela Berisha', phone: '+355 68 987 6543', agency: 'Tirana Homes' }, postedAt: '2026-06-18T14:30:00Z', lat: 41.3781, lng: 19.7926 },
  { id: 'pr-003', title: 'Apartament 3+1 me pamje nga deti – Durrës Plazh', titleEn: 'Sea View 3+1 Apartment – Durrës Beach', price: 2100, currency: 'EUR', listingType: 'rent', propertyType: 'apartment', location: { city: 'Durrës', area: 'Plazh', country: 'Albania' }, bedrooms: 3, bathrooms: 2, size: 118, description: 'Apartament luksoz direkt në plazh.', descriptionEn: 'Luxury apartment right on the beach.', features: ['Pamje nga deti', 'Ballkon i madh'], images: [img(1036), img(201)], agent: { name: 'Kujtim Leka', phone: '+355 67 445 2211', agency: 'Adriatic Properties' }, postedAt: '2026-06-22T09:00:00Z', lat: 41.3135, lng: 19.4484 },
  { id: 'pr-004', title: 'Vilë e bukur me pishinë në Sarandë', titleEn: 'Beautiful Villa with Pool in Sarandë', price: 485000, currency: 'EUR', listingType: 'sale', propertyType: 'villa', location: { city: 'Sarandë', area: 'Qendër', country: 'Albania' }, bedrooms: 5, bathrooms: 4, size: 320, description: 'Vilë moderne me pishinë private dhe pamje të mahnitshme.', descriptionEn: 'Modern villa with private pool and breathtaking views.', features: ['Pishinë private', 'Pamje nga deti'], images: [img(1005), img(30)], agent: { name: 'Olti Shehu', phone: '+355 69 778 9900', agency: 'South Coast Realty' }, postedAt: '2026-06-15T11:45:00Z', lat: 39.8597, lng: 20.0271 },
  { id: 'pr-005', title: 'Apartament 1+1 në Qendrën e Prishtinës', titleEn: '1+1 Apartment in Central Pristina', price: 95000, currency: 'EUR', listingType: 'sale', propertyType: 'apartment', location: { city: 'Prishtina', area: 'Qendër', country: 'Kosovo' }, bedrooms: 1, bathrooms: 1, size: 52, description: 'Apartament i vogël por shumë i mirëmbajtur.', descriptionEn: 'Small but very well-maintained apartment.', features: ['Qendër', 'Afër transportit'], images: [img(201)], agent: { name: 'Vjosa Berisha', phone: '+383 44 112 334', agency: 'Prishtina Properties' }, postedAt: '2026-06-23T08:20:00Z', lat: 42.6629, lng: 21.1655 },
  { id: 'pr-006', title: 'Shtëpi tradicionale me oborr në Prizren', titleEn: 'Traditional House with Courtyard in Prizren', price: 175000, currency: 'EUR', listingType: 'sale', propertyType: 'house', location: { city: 'Prizren', area: 'Qendër Historike', country: 'Kosovo' }, bedrooms: 3, bathrooms: 2, size: 145, description: 'Shtëpi tradicionale e restauruar.', descriptionEn: 'Carefully restored traditional house.', features: ['Oborr', 'Historike'], images: [img(48), img(251)], agent: { name: 'Luan Gashi', phone: '+383 49 556 778', agency: 'Prizren Estates' }, postedAt: '2026-06-10T16:00:00Z', lat: 42.2087, lng: 20.7400 },
  { id: 'pr-007', title: 'Apartament 2+1 me qira afër Bllokut – Tiranë', titleEn: '2+1 Apartment for Rent near Blloku', price: 850, currency: 'EUR', listingType: 'rent', propertyType: 'apartment', location: { city: 'Tirana', area: 'Blloku', country: 'Albania' }, bedrooms: 2, bathrooms: 1, size: 78, description: 'Apartament shumë komod për qira.', descriptionEn: 'Very comfortable long-term rental.', features: ['Pajisur'], images: [img(29)], agent: { name: 'Elda Krasniqi', phone: '+355 68 321 9090', agency: 'Urban Living' }, postedAt: '2026-06-24T07:50:00Z', lat: 41.3178, lng: 19.8102 },
  { id: 'pr-008', title: 'Tokë ndërtimi 850m² në Kashar', titleEn: '850m² Building Land in Kashar', price: 125000, currency: 'EUR', listingType: 'sale', propertyType: 'land', location: { city: 'Tirana', area: 'Kashar', country: 'Albania' }, bedrooms: 0, bathrooms: 0, size: 850, description: 'Tokë e rrafshët për ndërtim me leje të gatshme.', descriptionEn: 'Flat buildable land with permits ready.', features: ['Leje ndërtimi'], images: [img(77)], agent: { name: 'Dritan Shehu', phone: '+355 69 555 2211', agency: 'Land & Build' }, postedAt: '2026-06-12T13:10:00Z', lat: 41.3629, lng: 19.7601 },
  { id: 'pr-009', title: 'Vilë luksoze në Pejë me pamje malore', titleEn: 'Luxury Villa in Peja with Mountain Views', price: 320000, currency: 'EUR', listingType: 'sale', propertyType: 'villa', location: { city: 'Pejë', area: 'Qendër', country: 'Kosovo' }, bedrooms: 4, bathrooms: 3, size: 265, description: 'Vilë e re me arkitekturë moderne.', descriptionEn: 'Newly built villa with modern architecture.', features: ['Pamje malore', 'Pishinë'], images: [img(30)], agent: { name: 'Blerta Morina', phone: '+383 45 998 112', agency: 'Kosova Villas' }, postedAt: '2026-06-19T19:30:00Z', lat: 42.6591, lng: 20.2885 },
  { id: 'pr-010', title: 'Zyrë moderne 120m² në Tiranë – Qendër', titleEn: 'Modern 120m² Office in Central Tirana', price: 2400, currency: 'EUR', listingType: 'rent', propertyType: 'commercial', location: { city: 'Tirana', area: 'Qendër', country: 'Albania' }, bedrooms: 0, bathrooms: 2, size: 120, description: 'Zyra e bukur e ndarë në hapësira pune.', descriptionEn: 'Beautiful office with meeting rooms.', features: ['Meeting room'], images: [img(160)], agent: { name: 'Gentian Leka', phone: '+355 69 812 3344', agency: 'Commercial Spaces AL' }, postedAt: '2026-06-17T12:00:00Z', lat: 41.3275, lng: 19.8189 },
  { id: 'pr-011', title: 'Apartament 3+1 në Arbëria – Prishtinë', titleEn: '3+1 Apartment in Arbëria – Pristina', price: 148000, currency: 'EUR', listingType: 'sale', propertyType: 'apartment', location: { city: 'Prishtina', area: 'Arbëria', country: 'Kosovo' }, bedrooms: 3, bathrooms: 2, size: 105, description: 'Apartament familjar i ri në lagjen e preferuar.', descriptionEn: 'New family apartment.', features: ['Parkim'], images: [img(1033)], agent: { name: 'Rina Krasniqi', phone: '+383 44 667 889', agency: 'Capital Homes Kosovo' }, postedAt: '2026-06-21T15:40:00Z', lat: 42.6515, lng: 21.1409 },
  { id: 'pr-012', title: 'Shtëpi me qira afër Liqenit të Shkodrës', titleEn: 'House for Rent near Shkodra Lake', price: 650, currency: 'EUR', listingType: 'rent', propertyType: 'house', location: { city: 'Shkodër', area: 'Liqeni', country: 'Albania' }, bedrooms: 3, bathrooms: 2, size: 140, description: 'Shtëpi e qetë me kopsht dhe pamje të liqenit.', descriptionEn: 'Peaceful house with garden and lake views.', features: ['Kopsht', 'Pamje liqeni'], images: [img(90)], agent: { name: 'Ilir Përndreca', phone: '+355 67 233 4455', agency: 'North Properties' }, postedAt: '2026-06-16T10:25:00Z', lat: 42.0403, lng: 19.5032 },
  { id: 'pr-013', title: 'Apartament 2+1 i ri në Vlorë – Lungomare', titleEn: 'Brand New 2+1 Apartment in Vlorë – Lungomare', price: 138000, currency: 'EUR', listingType: 'sale', propertyType: 'apartment', location: { city: 'Vlorë', area: 'Lungomare', country: 'Albania' }, bedrooms: 2, bathrooms: 2, size: 88, description: 'Apartament i ri me pamje nga deti.', descriptionEn: 'New high-quality apartment with sea views.', features: ['Pamje deti'], images: [img(65)], agent: { name: 'Besa Hysa', phone: '+355 69 401 7722', agency: 'Vlorë Realty' }, postedAt: '2026-06-23T18:00:00Z', lat: 40.4668, lng: 19.4914 },
  { id: 'pr-014', title: 'Tokë bujqësore 1.2 ha afër Mitrovicës', titleEn: '1.2 ha Agricultural Land near Mitrovica', price: 68000, currency: 'EUR', listingType: 'sale', propertyType: 'land', location: { city: 'Mitrovicë', area: 'Fshat', country: 'Kosovo' }, bedrooms: 0, bathrooms: 0, size: 12000, description: 'Tokë bujqësore pjellore.', descriptionEn: 'Fertile agricultural land.', features: ['Ujë'], images: [img(77)], agent: { name: 'Faton Berisha', phone: '+383 45 223 445', agency: 'Agro Land Kosovo' }, postedAt: '2026-06-08T09:15:00Z', lat: 42.8910, lng: 20.8650 },
  { id: 'pr-015', title: 'Apartament studio në Gjilan – Qendër', titleEn: 'Studio Apartment in Gjilan Center', price: 480, currency: 'EUR', listingType: 'rent', propertyType: 'apartment', location: { city: 'Gjilan', area: 'Qendër', country: 'Kosovo' }, bedrooms: 0, bathrooms: 1, size: 38, description: 'Studio shumë e pastër dhe e ndriçuar.', descriptionEn: 'Very clean and bright studio.', features: ['Qendër'], images: [img(29)], agent: { name: 'Arta Selimi', phone: '+383 43 778 991', agency: 'Gjilan Homes' }, postedAt: '2026-06-25T06:30:00Z', lat: 42.4617, lng: 21.4686 },
];

export const allCities = ['Tirana', 'Durrës', 'Vlorë', 'Shkodër', 'Sarandë', 'Prishtina', 'Prizren', 'Pejë', 'Mitrovicë', 'Gjilan'];
export const propertyTypeLabels: Record<PropertyType, string> = { apartment: 'Apartment', house: 'House', villa: 'Villa', land: 'Land', commercial: 'Commercial' };
