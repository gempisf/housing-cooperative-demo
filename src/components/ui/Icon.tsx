import {
  Award, BadgeCheck, BedDouble, Building2, Calendar, CheckCircle2, ClipboardList, Clock,
  CreditCard, Eye, FileText, Flag, Heart, HeartHandshake, Home, KeyRound, Landmark, Mail,
  MapPin, MessageCircle, Phone, Receipt, Ruler, Scale, ShieldCheck, Sparkles, Target,
  Trees, Users, Wallet, type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '@/types';

const icons: Record<IconKey, LucideIcon> = {
  users: Users,
  building: Building2,
  home: Home,
  award: Award,
  target: Target,
  eye: Eye,
  flag: Flag,
  handshake: HeartHandshake,
  shield: ShieldCheck,
  file: FileText,
  landmark: Landmark,
  wallet: Wallet,
  receipt: Receipt,
  calendar: Calendar,
  'map-pin': MapPin,
  phone: Phone,
  mail: Mail,
  clock: Clock,
  sparkles: Sparkles,
  trees: Trees,
  bed: BedDouble,
  ruler: Ruler,
  'badge-check': BadgeCheck,
  'credit-card': CreditCard,
  heart: Heart,
  scale: Scale,
  message: MessageCircle,
  check: CheckCircle2,
  clipboard: ClipboardList,
  key: KeyRound,
};

/** Renders a Lucide icon from a string key, so data files stay free of React code. */
export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden="true" />;
}
