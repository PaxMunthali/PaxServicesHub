// /data/mockServices.ts
export interface Service {
    id: string;
    name: string;
    category: string;
    rating: number;
    distance: string;
  }
  
  export const services: Service[] = [
    { id: '1', name: 'John Plumbing', category: 'Plumbing', rating: 4.5, distance: '2km' },
    { id: '2', name: 'Bright Electric', category: 'Electrical', rating: 4.2, distance: '1.5km' },
    { id: '3', name: 'Quick Cleaners', category: 'Cleaning', rating: 4.7, distance: '3km' },
  ];