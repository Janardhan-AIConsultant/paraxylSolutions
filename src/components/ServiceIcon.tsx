import {
  AppWindow,
  BedDouble,
  Bot,
  Briefcase,
  DatabaseZap,
  Eye,
  FileScan,
  Fingerprint,
  Globe,
  GraduationCap,
  Laptop,
  Network,
  PhoneCall,
  Receipt,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Utensils,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { ServiceIconKey } from '../types/catalog';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'file-scan':
      return <FileScan className={className} aria-hidden="true" />;
    case 'database-zap':
      return <DatabaseZap className={className} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'phone-call':
      return <PhoneCall className={className} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'shopping-bag':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'app-window':
      return <AppWindow className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'fingerprint':
      return <Fingerprint className={className} aria-hidden="true" />;
    case 'truck':
      return <Truck className={className} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'bed-double':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
