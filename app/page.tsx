'use client';
import { useEffect, useState } from 'react';

type Lang = 'en' | 'es' | 'fr' | 'it' | 'de';

const T: Record<Lang, any> = {
  en: {
    subtitle: 'European Cloud Telemetry',
    liveDemo: 'LIVE DEMO',
    privateFeed: 'PRIVATE CLIENT FEED',
    online: '● 4G ONLINE',
    offline: '● OFFLINE',
    wbTitle: '⚖️ WEIGHBRIDGE LIVE',
    wbFeed: 'SIM7600 RS232 Live Feed',
    last: 'Last',
    genTitle: '🔥 GENERATOR EXHAUST',
    probe: 'Exhaust Probe',
    running: 'RUNNING',
    idle: 'IDLE',
    estDiesel: 'Est. Diesel Used',
    fuelTitle: '⛽ DIESEL TANK LEVEL',
    capacity: 'Capacity',
    suddenDrop: '• ⚠️ SUDDEN DROP!',
    normal: '• Normal',
    coldTitle: '❄️ COLD ROOM MONITOR',
    humidity: 'Humidity: 78% • Optimal',
    demoBtn: '⚠️ Demo: Trigger Diesel Theft Alert & Send to WhatsApp',
    csvBtn: '📥 Download Live Audit Report (CSV)',
    quoteBtn: '💬 Request Site Installation Quote on WhatsApp',
    supportBtn: '💬 Contact Oasis Technical Support on WhatsApp',
    logHeader: 'LIVE EVENT & WHATSAPP ALERT LOG',
    alertMsg: '🚨 OASIS 4G TELEMETRY ALERT: Sudden 180L diesel drop detected on Demo Site #01 while generator burn rate was normal!'
  },
  es: {
    subtitle: 'Telemetría Industrial en la Nube Europea',
    liveDemo: 'DEMO EN VIVO',
    privateFeed: 'PANEL PRIVADO DE CLIENTE',
    online: '● 4G EN LÍNEA',
    offline: '● DESCONECTADO',
    wbTitle: '⚖️ BÁSCULA PUENTE EN VIVO',
    wbFeed: 'Señal en Vivo SIM7600 RS232',
    last: 'Último',
    genTitle: '🔥 ESCAPE DEL GENERADOR',
    probe: 'Sonda de Escape',
    running: 'EN MARCHA',
    idle: 'DETENIDO',
    estDiesel: 'Diésel Est. Consumido',
    fuelTitle: '⛽ NIVEL TANQUE DIÉSEL',
    capacity: 'Capacidad',
    suddenDrop: '• ⚠️ ¡CAÍDA BRUSCA!',
    normal: '• Normal',
    coldTitle: '❄️ MONITOR CÁMARA FRIGORÍFICA',
    humidity: 'Humedad: 78% • Óptima',
    demoBtn: '⚠️ Demo: Simular Robo de Diésel y Enviar a WhatsApp',
    csvBtn: '📥 Descargar Informe de Auditoría (CSV)',
    quoteBtn: '💬 Solicitar Presupuesto de Instalación por WhatsApp',
    supportBtn: '💬 Contactar Soporte Técnico Oasis por WhatsApp',
    logHeader: 'REGISTRO DE EVENTOS Y ALERTAS WHATSAPP',
    alertMsg: '🚨 ALERTA TELEMETRÍA 4G OASIS: ¡Caída repentina de 180L de diésel detectada mientras el consumo del generador era normal!'
  },
  fr: {
    subtitle: 'Télémétrie Industrielle Cloud Européenne',
    liveDemo: 'DÉMO EN DIRECT',
    privateFeed: 'FLUX CLIENT PRIVÉ',
    online: '● 4G EN LIGNE',
    offline: '● HORS LIGNE',
    wbTitle: '⚖️ PONT-BASCULE EN DIRECT',
    wbFeed: 'Flux Direct SIM7600 RS232',
    last: 'Dernier',
    genTitle: '🔥 ÉCHAPPEMENT GÉNÉRATEUR',
    probe: 'Sonde d’Échappement',
    running: 'EN MARCHE',
    idle: 'ARRÊTÉ',
    estDiesel: 'Diesel Est. Consommé',
    fuelTitle: '⛽ NIVEAU CUVE DIESEL',
    capacity: 'Capacité',
    suddenDrop: '• ⚠️ CHUTE BRUSQUE !',
    normal: '• Normal',
    coldTitle: '❄️ CONTRÔLE CHAMBRE FROIDE',
    humidity: 'Humidité : 78% • Optimale',
    demoBtn: '⚠️ Démo : Simuler Vol de Diesel et Envoyer sur WhatsApp',
    csvBtn: '📥 Télécharger le Rapport d’Audit (CSV)',
    quoteBtn: '💬 Demander un Devis d’Installation sur WhatsApp',
    supportBtn: '💬 Contacter le Support Technique Oasis sur WhatsApp',
    logHeader: 'JOURNAL DES ÉVÉNEMENTS ET ALERTES WHATSAPP',
    alertMsg: '🚨 ALERTE TÉLÉMÉTRIE 4G OASIS : Chute soudaine de 180L de diesel détectée alors que la consommation du générateur était normale !'
  },
  it: {
    subtitle: 'Telemetria Industriale Cloud Europea',
    liveDemo: 'DEMO DAL VIVO',
    privateFeed: 'PORTALE PRIVATO CLIENTE',
    online: '● 4G ONLINE',
    offline: '● OFFLINE',
    wbTitle: '⚖️ PESA A PONTE LIVE',
    wbFeed: 'Flusso Live SIM7600 RS232',
    last: 'Ultimo',
    genTitle: '🔥 SCARICO GENERATORE',
    probe: 'Sonda di Scarico',
    running: 'IN FUNZIONE',
    idle: 'FERMO',
    estDiesel: 'Gasolio Est. Usato',
    fuelTitle: '⛽ LIVELLO SERBATOIO GASOLIO',
    capacity: 'Capacità',
    suddenDrop: '• ⚠️ CALO IMPROVVISO!',
    normal: '• Normale',
    coldTitle: '❄️ MONITOR CELLA FRIGORIFERA',
    humidity: 'Umidità: 78% • Ottimale',
    demoBtn: '⚠️ Demo: Simula Furto Gasolio e Invia su WhatsApp',
    csvBtn: '📥 Scarica Report di Audit (CSV)',
    quoteBtn: '💬 Richiedi Preventivo Installazione su WhatsApp',
    supportBtn: '💬 Contatta Supporto Tecnico Oasis su WhatsApp',
    logHeader: 'REGISTRO EVENTI E AVVISI WHATSAPP',
    alertMsg: '🚨 ALLERTA TELEMETRIA 4G OASIS: Rilevato calo improvviso di 180L di gasolio mentre il consumo del generatore era normale!'
  },
  de: {
    subtitle: 'Europäische Cloud-Industrietelemetrie',
    liveDemo: 'LIVE-DEMO',
    privateFeed: 'PRIVATES KUNDENPORTAL',
    online: '● 4G ONLINE',
    offline: '● OFFLINE',
    wbTitle: '⚖️ FAHRZEUGWAAGE LIVE',
    wbFeed: 'SIM7600 RS232 Live-Daten',
    last: 'Letzte',
    genTitle: '🔥 GENERATOR-ABGAS',
    probe: 'Abgassonde',
    running: 'LÄUFT',
    idle: 'LEERLAUF',
    estDiesel: 'Gesch. Dieselverbrauch',
    fuelTitle: '⛽ DIESELTANK-FÜLLSTAND',
    capacity: 'Kapazität',
    suddenDrop: '• ⚠️ PLÖTZLICHER ABFALL!',
    normal: '• Normal',
    coldTitle: '❄️ KÜHLRAUM-ÜBERWACHUNG',
    humidity: 'Luftfeuchtigkeit: 78% • Optimal',
    demoBtn: '⚠️ Demo: Dieseldiebstahl auslösen & an WhatsApp senden',
    csvBtn: '📥 Live-Prüfbericht herunterladen (CSV)',
    quoteBtn: '💬 Installationsangebot per WhatsApp anfordern',
    supportBtn: '💬 Oasis Technischen Support per WhatsApp kontaktieren',
    logHeader: 'LIVE-EREIGNIS- & WHATSAPP-ALARMPROTOKOLL',
    alertMsg: '🚨 OASIS 4G-TELEMETRIEALARM: Plötzlicher Abfall von 180L Diesel erkannt, während der Generatorverbrauch normal war!'
  }
};

const weightSteps = [
  { w: 0, st: 'Empty Scale' },
  { w: 12400, st: 'Truck Entering...' },
  { w: 28150, st: 'Stabilizing...' },
  { w: 28450, st: 'STABLE — Ticket Logged' },
  { w: 28450, st: 'STABLE — Ticket Logged' },
  { w: 9800, st: 'Truck Exiting...' },
  { w: 0, st: 'Empty Scale' }
];

const WHATSAPP_PHONE = '2348163530782';

export default function OasisDashboard() {
  const [lang, setLang] = useState<Lang>('en');
  const [siteId, setSiteId] = useState<string | null>(null);
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const [siteName, setSiteName] = useState('Demo Site #01');
  const [online, setOnline] = useState(true);

  const [step, setStep] = useState(0);
  const [ticket, setTicket] = useState('TKT-1042 (28,450 kg)');
  const [temp, setTemp] = useState(312);
  const [hours, setHours] = useState(1428.4);
  const [kva, setKva] = useState(250);
  const [fuel, setFuel] = useState(3420);
  const [fuelCap, setFuelCap] = useState(4000);
  const [fuelAlert, setFuelAlert] = useState(false);
  const [cold, setCold] = useState(-18.5);
  const [alerts, setAlerts] = useState([
    { time: '14:10', msg: 'Truck KJA-482-XY weighed 28,450 kg (Ticket #1042)' }
  ]);

  const t = T[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('site');
    const k = params.get('key');
    if (s) {
      setSiteId(s.toUpperCase());
      setSiteKey(k);
      setSiteName(s.toUpperCase());
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(async () => {
      if (siteId) {
        try {
          const res = await fetch(`/api/site/${siteId}?key=${siteKey || ''}`);
          if (res.ok) {
            const d = await res.json();
            setOnline(d.online ?? true);
            setSiteName(d.siteName || siteId);
            setTicket(d.lastTicket || 'No tickets yet');
            setTemp(d.exhaustTempC ?? 0);
            setHours(d.totalHours ?? 0);
            setKva(d.kva ?? 250);
            setFuel(d.fuelLiters ?? 0);
            setFuelCap(d.fuelCapacity ?? 4000);
            setFuelAlert(Boolean(d.fuelAlert));
            setCold(d.coldTempC ?? 0);
            if (d.alerts) setAlerts(d.alerts);
          }
        } catch {
          setOnline(false);
        }
        return;
      }

      setStep((prev) => {
        const next = prev + 1;
        const curr = weightSteps[next % weightSteps.length];
        if (curr.w === 28450 && next % weightSteps.length === 3) {
          const tkt = 'TKT-' + (1040 + Math.floor(Math.random() * 90)) + ' (28,450 kg)';
          setTicket(tkt);
          setAlerts((a) => [{ time: new Date().toTimeString().slice(0, 5), msg: `Stable weight 28,450 kg logged (${tkt})` }, ...a].slice(0, 6));
        }
        return next;
      });
      setTemp(310 + Math.floor(Math.random() * 8));
      setHours((h) => Number((h + 0.01).toFixed(2)));
      setCold(Number((-18.6 + Math.random() * 0.4).toFixed(1)));
    }, 2500);
    return () => clearInterval(timer);
  }, [siteId, siteKey]);

  const handleTriggerAlert = () => {
    const nowTime = new Date().toTimeString().slice(0, 5);
    setFuel((f) => Math.max(200, f - 180));
    setFuelAlert(true);
    setAlerts((a) => [{ time: nowTime, msg: `[${nowTime}] ${t.alertMsg}` }, ...a].slice(0, 6));
  };

  const exportCsvReport = () => {
    const rows = [
      ['Timestamp', 'Site', 'Last Weighbridge Ticket', 'Gen Exhaust Temp (C)', 'Gen Runtime (Hrs)', 'Diesel Level (L)', 'Cold Room (C)'],
      [new Date().toISOString(), siteName, ticket, temp, hours, fuel, cold]
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${siteId || 'OASIS-DEMO'}-telemetry-report.csv`;
    a.click();
  };

  const currentWeight = weightSteps[step % weightSteps.length];
  const expectedDiesel = Number((kva * 0.21 * (145 / 60)).toFixed(1));
  return (
    <div style={{ fontFamily: 'system-ui,sans-serif', background: '#0b132b', color: '#fff', minHeight: '100vh', padding: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, borderBottom: '1px solid #1c2541', paddingBottom: 12, marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17 }}>OASIS TECHNICAL AUTOMATION ENT</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>
            {t.subtitle} • {siteName} ({siteId ? t.privateFeed : t.liveDemo})
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {(['en', 'es', 'fr', 'it', 'de'] as Lang[]).map((code) => (
            <button
              key={code}
              onClick={() => setLang(code)}
              style={{
                background: lang === code ? '#38bdf8' : '#1c2541',
                color: lang === code ? '#0b132b' : '#cbd5e1',
                border: '1px solid #3a506b',
                borderRadius: 6,
                padding: '4px 8px',
                fontWeight: 700,
                fontSize: 11,
                cursor: 'pointer',
                textTransform: 'uppercase'
              }}
            >
              {code}
            </button>
          ))}
          <span style={{ background: online ? '#10b981' : '#ef4444', color: online ? '#052e16' : '#fff', fontWeight: 700, padding: '5px 12px', borderRadius: 99, fontSize: 12 }}>
            {online ? t.online : t.offline}
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14 }}>
        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>{t.wbTitle}</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#38bdf8' }}>{currentWeight.w.toLocaleString()} kg</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>{siteId ? t.wbFeed : currentWeight.st}</div>
          <div style={{ fontSize: 13, color: '#34d399', marginTop: 4 }}>{t.last}: {ticket}</div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>{t.genTitle} ({kva} kVA)</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#4ade80' }}>{hours} hrs</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>{t.probe}: {temp}°C ({temp > 60 ? t.running : t.idle})</div>
          <div style={{ fontSize: 13, color: '#fbbf24', marginTop: 4 }}>{t.estDiesel}: {expectedDiesel} L</div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>{t.fuelTitle}</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#38bdf8' }}>{fuel.toLocaleString()} L</div>
          <div style={{ fontSize: 13, color: fuelAlert ? '#f87171' : '#cbd5e1' }}>
            {Math.round((fuel / fuelCap) * 100)}% {t.capacity} {fuelAlert ? t.suddenDrop : t.normal}
          </div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>{t.coldTitle}</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#60a5fa' }}>{cold} °C</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>{t.humidity}</div>
        </div>
      </div>

      {!siteId ? (
        <a
          href={`https://wa.me{WHATSAPP_PHONE}?text=${encodeURIComponent(t.alertMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTriggerAlert}
          style={{ display: 'block', textAlign: 'center', background: '#ef4444', color: '#fff', padding: 14, borderRadius: 10, fontWeight: 700, textDecoration: 'none', marginTop: 16, fontSize: 14 }}
        >
          {t.demoBtn}
        </a>
      ) : (
        <button
          onClick={exportCsvReport}
          style={{ background: '#2563eb', color: '#fff', border: 'none', padding: 14, borderRadius: 10, fontWeight: 700, cursor: 'pointer', width: '100%', marginTop: 16, fontSize: 14 }}
        >
          {t.csvBtn}
        </button>
      )}

      <a
        href={`https://wa.me{WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Oasis Technical Automation Ent, I viewed your live 4G telemetry demo and would like a quote for my site.')}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', textAlign: 'center', background: '#10b981', color: '#052e16', padding: 14, borderRadius: 10, fontWeight: 800, textDecoration: 'none', marginTop: 10, fontSize: 14 }}
      >
        {siteId ? t.supportBtn : t.quoteBtn}
      </a>

      <h3 style={{ marginTop: 20, fontSize: 14, color: '#94a3b8' }}>{t.logHeader}</h3>
      {alerts.map((a, i) => (
        <div key={i} style={{ background: '#1e293b', borderLeft: '4px solid #f59e0b', padding: 10, marginTop: 8, borderRadius: 6, fontSize: 13 }}>
          <b>[{a.time}]</b> {a.msg}
        </div>
      ))}
    </div>
  );
}

