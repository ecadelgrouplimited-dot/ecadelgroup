import {
  BellRing, Compass, Globe, HeartPulse, Landmark, Layers, Network, Radio, ReceiptText, Server, ShieldCheck, Smartphone, Sparkles, Truck, UsersRound, UtensilsCrossed, Wallet, type LucideProps,
} from "lucide-react";

const icons = {
  bell: BellRing, compass: Compass, globe: Globe, layers: Layers, radio: Radio, receipt: ReceiptText,
  heart: HeartPulse, landmark: Landmark, network: Network, phone: Smartphone, truck: Truck, wallet: Wallet,
  server: Server, shield: ShieldCheck, sparkles: Sparkles, users: UsersRound, utensils: UtensilsCrossed,
};

/** Draws an icon by the name used in the lib/ data files. Always decorative. */
export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Found = icons[name as keyof typeof icons] ?? Layers;
  return <Found aria-hidden="true" {...props} />;
}
