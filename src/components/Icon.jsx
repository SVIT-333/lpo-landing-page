import {
  Phone, ArrowRight, Check, ShieldCheck, Scale, Award, CalendarClock, Landmark,
  CheckCircle2, Search, Users, TrendingUp, TrendingDown, PhoneCall, Layers,
  Workflow, Trophy, UserCheck, FileText, FileCheck, Shield, BadgeCheck, Zap,
  Calendar, DollarSign, Database, BarChart3, Receipt, CheckSquare, Clock,
  ClipboardList, CalendarCheck, MessageSquare, FileHeart, AlarmClock,
  Activity, Video, PenLine, XCircle, Plus, MapPin, Mail, Lock, Star,
} from 'lucide-react'

const MAP = {
  Phone, ArrowRight, Check, ShieldCheck, Scale, Award, CalendarClock, Landmark,
  CheckCircle2, Search, Users, TrendingUp, TrendingDown, PhoneCall, Layers,
  Workflow, Trophy, UserCheck, FileText, FileCheck, Shield, BadgeCheck, Zap,
  Calendar, DollarSign, Database, BarChart3, Receipt, CheckSquare, Clock,
  ClipboardList, CalendarCheck, MessageSquare, FileHeart, AlarmClock,
  Activity, Video, PenLine, XCircle, Plus, MapPin, Mail, Lock, Star,
}

function toKey(name) {
  return name.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
    .replace(/^[a-z]/, c => c.toUpperCase())
}

export default function Icon({ name, size = 16, ...props }) {
  const Comp = MAP[toKey(name)]
  return Comp ? <Comp size={size} {...props} /> : null
}
