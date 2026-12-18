export type OrderAnswers = {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  venue: string;
  serviceStyle: string;
  menuItems: string[];
  dietaryNeeds: string[];
  budget: string;
  notes: string;
};

export const emptyAnswers: OrderAnswers = {
  fullName: '', email: '', phone: '', eventType: '', eventDate: '', guestCount: '', venue: '',
  serviceStyle: '', menuItems: [], dietaryNeeds: [], budget: '', notes: '',
};

export const EVENT_TYPES = ['Wedding', 'Birthday', 'Engagement', 'Corporate', 'Graduation', 'Other'];
export const SERVICE_STYLES = ['Open buffet', 'Plated dinner', 'Food stations', 'Drop-off / boxes'];
export const MENU_ITEMS = ['Appetizers', 'Main courses', 'Grills', 'Salads', 'Desserts', 'Event cake', 'Drinks & juices'];
export const DIETARY = ['Vegetarian', 'Vegan', 'Gluten-free', 'Nut allergy'];
export const BUDGETS = ['Under 300 EGP', '300–600 EGP', '600–1,000 EGP', 'Over 1,000 EGP'];

export type Errors = Partial<Record<keyof OrderAnswers, string>>;

export function validateStep(step: number, a: OrderAnswers): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!a.fullName.trim()) e.fullName = 'Enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim())) e.email = 'Enter an email like name@example.com';
    if (a.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone number with country code, like +20 100 123 4567';
  }
  if (step === 1) {
    if (!a.eventType) e.eventType = 'Choose the kind of event';
    if (!a.eventDate) e.eventDate = 'Pick the event date';
    const n = Number(a.guestCount);
    if (!Number.isInteger(n) || n < 1) e.guestCount = 'Enter the number of guests, like 150';
    if (!a.venue.trim()) e.venue = 'Enter the venue or address';
  }
  if (step === 2) {
    if (!a.serviceStyle) e.serviceStyle = 'Choose a service style';
    if (a.menuItems.length === 0) e.menuItems = 'Pick at least one item';
  }
  return e;
}
