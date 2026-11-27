'use client';
import { useEffect, useState } from 'react';
import { createAppointment, waLink } from '@/lib/api';

const services = ['Avaliação e limpeza', 'Clareamento dental', 'Restaurações estéticas', 'Ortodontia', 'Implantes', 'Urgência odontológica'];
const times = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
const empty = { name: '', phone: '', service: '', date: '', time: '' };

const field = 'w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-lagoon focus:ring-4 focus:ring-lagoon/15';

export default function AppointmentForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done

  useEffect(() => {
    const onDate = (e) => setForm((f) => ({ ...f, date: e.detail }));
    const onService = (e) => setForm((f) => ({ ...f, service: e.detail }));
    window.addEventListener('pick-date', onDate);
    window.addEventListener('pick-service', onService);
    return () => {
      window.removeEventListener('pick-date', onDate);
      window.removeEventListener('pick-service', onService);
    };
  }, []);

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'phone') {
      v = v.replace(/\D/g, '').slice(0, 11)
        .replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{1,4})$/, '$1-$2');
    }
    setForm({ ...form, [k]: v });
    setErrors({ ...errors, [k]: undefined });
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = 'Informe seu nome completo.';
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Informe um telefone com DDD.';
    if (!form.service) e.service = 'Escolha um tratamento.';
    if (!form.date) e.date = 'Escolha uma data.';
    if (!form.time) e.time = 'Escolha um horário.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('sending');
    try { await createAppointment(form); } catch { /* sem API ainda: segue pelo WhatsApp */ }
    setStatus('done');
  };

  const message = `Olá! Sou ${form.name} e gostaria de agendar: ${form.service}, em ${form.date.split('-').reverse().join('/')} às ${form.time}.`;
  const err = (k) => errors[k] && <p role="alert" className="mt-1 text-sm text-red-700">{errors[k]}</p>;
  const border = (k) => (errors[k] ? 'border-red-500' : 'border-ink/15');

  return (
    <section id="agendar" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Agende sua consulta</h2>
        <p className="mt-4 text-ink/70">Leva menos de um minuto. Confirmamos o horário pelo WhatsApp.</p>

        {status === 'done' ? (
          <div className="mt-10 rounded-3xl bg-mist p-8" role="status">
            <p className="font-display text-2xl font-semibold">Pedido enviado, {form.name.split(' ')[0]}.</p>
            <p className="mt-2 text-ink/75">Para agilizar, confirme direto com a recepção.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink(message)} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-lagoon">Confirmar no WhatsApp</a>
              <button onClick={() => { setForm(empty); setStatus('idle'); }} className="rounded-full border border-ink/20 px-6 py-3 font-medium hover:bg-white">Novo agendamento</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-10 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-1">Nome completo
              <input value={form.name} onChange={set('name')} autoComplete="name" className={`${field} ${border('name')} mt-1`} />{err('name')}
            </label>
            <label className="block">Telefone
              <input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="(34) 99999-9999" className={`${field} ${border('phone')} mt-1`} />{err('phone')}
            </label>
            <label className="block sm:col-span-2">Tratamento
              <select value={form.service} onChange={set('service')} className={`${field} ${border('service')} mt-1`}>
                <option value="">Selecione</option>
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>{err('service')}
            </label>
            <label className="block">Data
              <input type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={set('date')} className={`${field} ${border('date')} mt-1`} />{err('date')}
            </label>
            <fieldset>
              <legend>Horário</legend>
              <div className="mt-1 grid grid-cols-4 gap-2">
                {times.map((t) => (
                  <button type="button" key={t} aria-pressed={form.time === t} onClick={() => set('time')({ target: { value: t } })}
                    className={`rounded-xl border py-2.5 text-sm font-medium transition ${form.time === t ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-white hover:border-lagoon'}`}>{t}</button>
                ))}
              </div>{err('time')}
            </fieldset>
            <button disabled={status === 'sending'} className="rounded-full bg-ink px-8 py-4 font-medium text-paper transition hover:bg-lagoon disabled:opacity-60 sm:col-span-2">
              {status === 'sending' ? 'Enviando…' : 'Agendar consulta'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
