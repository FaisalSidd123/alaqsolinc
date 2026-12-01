import {
  BadgeCheck,
  Check,
  Copy,
  FileBarChart2,
  Globe,
  Handshake,
  Lock,
  Menu,
  Package,
  PackageCheck,
  ShieldCheck,
  X
} from 'lucide-react';

export function CheckIcon({ size = 16 }) {
  return <Check size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function LockIcon({ size = 16 }) {
  return <Lock size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function CopyIcon({ size = 15 }) {
  return <Copy size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function MenuIcon({ size = 20 }) {
  return <Menu size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function CloseIcon({ size = 20 }) {
  return <X size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function CartonIcon({ size = 17 }) {
  return <Package size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function ProofIcon({ name, size = 20 }) {
  if (name === 'handshake') return <Handshake size={size} strokeWidth={1.5} aria-hidden="true" />;
  if (name === 'file-chart') return <FileBarChart2 size={size} strokeWidth={1.5} aria-hidden="true" />;
  return <ShieldCheck size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function DockBarIcon({ name, size = 20 }) {
  if (name === 'channels') return <ShieldCheck size={size} strokeWidth={1.5} aria-hidden="true" />;
  if (name === 'map') return <BadgeCheck size={size} strokeWidth={1.5} aria-hidden="true" />;
  if (name === 'marketplaces') return <Globe size={size} strokeWidth={1.5} aria-hidden="true" />;
  return <PackageCheck size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function BarcodeGraphic() {
  const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 2, 1, 3, 1, 2, 1, 2];
  let x = 0;
  return (
    <svg width="124" height="28" viewBox="0 0 124 28" fill="none" aria-hidden="true">
      {bars.map((w, idx) => {
        const rectX = x;
        const barW = w * 1.9;
        x += barW + (idx % 2 === 0 ? 2 : 1.7);
        return <rect key={idx} x={rectX} y={0} width={barW} height={28} fill="#13294B" />;
      })}
    </svg>
  );
}
