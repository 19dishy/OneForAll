/**
 * Type declarations for OneForAll Multi-Service Platform
 */

export type ServiceType = 'home' | 'barber' | 'grocery' | 'hotel' | 'medico' | 'orders' | 'loyalty';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: 'grocery' | 'medico';
}

export interface BarberBooking {
  id: string;
  serviceName: string;
  price: number;
  barberName: string;
  barberAvatar: string;
  date: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface HotelBooking {
  id: string;
  roomName: string;
  pricePerNight: number;
  nights: number;
  totalPrice: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  customerName: string;
  customerEmail: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ClaimedReward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  code: string;
  claimedAt: string;
  isUsed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  unit: string;
  category: string;
  description: string;
}
