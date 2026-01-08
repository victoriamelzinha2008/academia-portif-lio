
import React from 'react';
import { Dumbbell, Clock, Users, ThermometerSnowflake, ShieldCheck, Zap } from 'lucide-react';
import { Plan, Feature, BusinessHours } from './types';

export const GYM_NAME = "Titanium Fitness";
// Formato wa.me: código do país (55) + DDD (88) + número (00000000)
export const WHATSAPP_NUMBER = "558800000000";
export const GYM_ADDRESS = "Av. Principal, 1000 - Centro, São Paulo - SP";
export const GYM_PHONE = "(88) 0000-0000";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GYM_ADDRESS)}`;

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Equipamentos Modernos',
    description: 'Aparelhos de última geração para maximizar seus resultados.',
    icon: 'dumbbell'
  },
  {
    id: 'f2',
    title: 'Ambiente Climatizado',
    description: 'Treine com total conforto térmico durante todo o ano.',
    icon: 'thermometer'
  },
  {
    id: 'f3',
    title: 'Profissionais Qualificados',
    description: 'Suporte constante de instrutores preparados para te guiar.',
    icon: 'users'
  },
  {
    id: 'f4',
    title: 'Horários Flexíveis',
    description: 'Aberto cedo até tarde para se adaptar à sua rotina.',
    icon: 'clock'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'p1',
    name: 'Diária',
    duration: '1 dia',
    price: '35,00',
    benefits: ['Acesso completo', 'Avaliação rápida', 'Sem contrato']
  },
  {
    id: 'p2',
    name: 'Mensal',
    duration: '30 dias',
    price: '129,90',
    benefits: ['Acesso ilimitado', 'Avaliação física', 'Dicas nutricionais'],
    isHighlighted: false
  },
  {
    id: 'p3',
    name: 'Trimestral',
    duration: '90 dias',
    price: '99,90',
    benefits: ['Melhor custo-benefício', 'Acesso ilimitado', 'Treino personalizado', 'Avaliação completa'],
    isHighlighted: true
  }
];

export const HOURS: BusinessHours[] = [
  { day: 'Segunda a Sexta', hours: '05h às 23h' },
  { day: 'Sábados', hours: '08h às 18h' },
  { day: 'Domingos', hours: '09h às 13h' },
  { day: 'Feriados', hours: 'Fechado' }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'dumbbell': return <Dumbbell className="w-8 h-8" />;
    case 'thermometer': return <ThermometerSnowflake className="w-8 h-8" />;
    case 'users': return <Users className="w-8 h-8" />;
    case 'clock': return <Clock className="w-8 h-8" />;
    case 'shield': return <ShieldCheck className="w-8 h-8" />;
    case 'zap': return <Zap className="w-8 h-8" />;
    default: return <Dumbbell className="w-8 h-8" />;
  }
};
