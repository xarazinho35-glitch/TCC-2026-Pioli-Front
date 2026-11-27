'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit' });

export default function Hero() {
  const [days, setDays] = useState([]);

  // Próximos 5 dias úteis (calculado no cliente para evitar divergência de hidratação)
  useEffect(() => {
    const list = [];
    const d = new Date();
    while (list.length < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) list.push(new Date(d));
    }
    setDays(list);
  }, []);

  const pick = (date) => {
    const iso = date.toISOString().slice(0, 10);
    window.dispatchEvent(new CustomEvent('pick-date', { detail: iso }));
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-2 md:pt-36">
      <div className="rise">
        <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
          Seu sorriso, cuidado sem pressa.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
          Avaliação completa, plano de tratamento claro e atendimento que explica cada etapa antes de começar.
        </p>

        <p className="mt-10 text-sm font-semibold">Escolha um dia para sua consulta</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {days.map((d) => (
            <button key={d.toISOString()} onClick={() => pick(d)}
              className="rounded-2xl border border-ink/15 bg-white px-4 py-3 text-sm font-medium capitalize transition hover:-translate-y-0.5 hover:border-lagoon hover:bg-mist">
              {fmt.format(d).replace('.', '')}
            </button>
          ))}
        </div>
        <a href="#agendar" className="mt-4 inline-block text-sm font-medium text-lagoon underline underline-offset-4">Ver todos os horários</a>
      </div>

      <div className="rise relative [animation-delay:.15s]">
        <div className="absolute -inset-4 -z-10 rounded-[3rem_3rem_9rem_3rem] bg-mint/40" />
        <Image src="/imagemsorriso.png" alt="Paciente sorrindo após tratamento odontológico" width={900} height={1000} priority
          className="aspect-[9/10] w-full rounded-[3rem_3rem_9rem_3rem] object-cover" />
      </div>
    </section>
  );
}
