import { waLink } from '@/lib/api';

export default function WhatsappFloat() {
  return (
    <a href={waLink('Olá! Gostaria de agendar uma consulta.')} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1FA855] p-4 text-white shadow-lg transition hover:scale-105 md:px-5">
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14c-.2.6-1.300 1.200-1.800 1.200-.5.100-1 .200-3.300-.700-2.800-1.200-4.600-4-4.700-4.200-.100-.200-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.100.300 0 .500l-.4.600-.3.300c-.1.100-.2.300-.1.500.5.900 1.200 1.600 2 2.100.8.500 1.200.6 1.400.7.200.100.400.100.500-.100l.8-1c.2-.2.300-.2.500-.1l1.800.9c.2.100.4.200.4.300.100.200.100.700-.100 1.200Z"/></svg>
      <span className="hidden text-sm font-semibold md:inline">Fale conosco</span>
    </a>
  );
}
