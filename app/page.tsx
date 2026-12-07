'use client';
import { useEffect, useState } from 'react';

const weightSteps = [
  { w: 0, st: 'Empty Scale' },
  { w: 12400, st: 'Truck Entering...' },
  { w: 28150, st: 'Stabilizing...' },
  { w: 28450, st: 'STABLE — Ticket Logged' },
  { w: 28450, st: 'STABLE — Ticket Logged' },
  { w: 9800, st: 'Truck Exiting...' },
  { w: 0, st: 'Empty Scale' }
];

export default function OasisDashboard() {
  const [step, setStep] = useState(0);
  const [ticket, setTicket] = useState('TKT-1042 (28,450 kg)');
  const [temp, setTemp] = useState(312);
  const [hours, setHours] = useState(1428.4);
  const [fuel, setFuel] = useState(3420);
  const [fuelAlert, setFuelAlert] = useState(false);
  const [cold, setCold] = useState(-18.5);
  const [alerts, setAlerts] = useState([
    { time: '14:10', msg: 'Truck KJA-482-XY weighed 28,450 kg (Ticket #1042)' }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => {
        const next = prev + 1;
        const curr = weightSteps[next % weightSteps.length];
        if (curr.w === 28450 && next % weightSteps.length === 3) {
          const tkt = 'TKT-' + (1040 + Math.floor(Math.random() * 90)) + ' (28,450 kg)';
          setTicket(tkt);
          setAlerts((a) => [{ time: new Date().toTimeString().slice(0, 5), msg: 'Stable weight 28,450 kg logged (' + tkt + ')' }, ...a].slice(0, 5));
        }
        return next;
      });
      setTemp(310 + Math.floor(Math.random() * 8));
      setHours((h) => Number((h + 0.01).toFixed(2)));
      setCold(Number((-18.6 + Math.random() * 0.4).toFixed(1)));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleTriggerAlert = () => {
    const nowTime = new Date().toTimeString().slice(0, 5);
    const alertText = '🚨 OASIS 4G TELEMETRY ALERT [' + nowTime + ']: Sudden 180L diesel drop detected on Demo Site #01 while 250kVA generator burn rate was normal!';
    setFuel((f) => Math.max(200, f - 180));
    setFuelAlert(true);
    setAlerts((a) => [{ time: nowTime, msg: alertText }, ...a].slice(0, 5));
  };

  const currentWeight = weightSteps[step % weightSteps.length];
  const expectedDiesel = Number((250 * 0.21 * (145 / 60)).toFixed(1));

  return (
    <div style={{ fontFamily: 'system-ui,sans-serif', background: '#0b132b', color: '#fff', minHeight: '100vh', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1c2541', paddingBottom: 12, marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17 }}>OASIS TECHNICAL AUTOMATION ENT</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>European Cloud Telemetry Solutions • LIVE DEMO</div>
        </div>
        <span style={{ background: '#10b981', color: '#052e16', fontWeight: 700, padding: '5px 12px', borderRadius: 99, fontSize: 12 }}>● 4G ONLINE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14 }}>
        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>⚖️ WEIGHBRIDGE LIVE</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#38bdf8' }}>{currentWeight.w.toLocaleString()} kg</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>{currentWeight.st}</div>
          <div style={{ fontSize: 13, color: '#34d399', marginTop: 4 }}>Last: {ticket}</div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>🔥 GENERATOR EXHAUST (250 kVA)</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#4ade80' }}>{hours} hrs</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>Exhaust Probe: {temp}°C (RUNNING)</div>
          <div style={{ fontSize: 13, color: '#fbbf24', marginTop: 4 }}>Est. Diesel Used: {expectedDiesel} L</div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>⛽ DIESEL TANK LEVEL</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#38bdf8' }}>{fuel.toLocaleString()} L</div>
          <div style={{ fontSize: 13, color: fuelAlert ? '#f87171' : '#cbd5e1' }}>
            {Math.round((fuel / 4000) * 100)}% Capacity {fuelAlert ? '• ⚠️ SUDDEN DROP!' : '• Normal'}
          </div>
        </div>

        <div style={{ background: '#1c2541', borderRadius: 12, padding: 16, border: '1px solid #3a506b' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>❄️ COLD ROOM MONITOR</div>
          <div style={{ fontSize: 32, fontWeight: 800, margin: '8px 0', color: '#60a5fa' }}>{cold} °C</div>
          <div style={{ fontSize: 13, color: '#cbd5e1' }}>Humidity: 78% • Optimal</div>
        </div>
      </div>

      <a
        href="https://whatsapp.com"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTriggerAlert}
        style={{ display: 'block', textAlign: 'center', background: '#ef4444', color: '#fff', padding: 14, borderRadius: 10, fontWeight: 700, textDecoration: 'none', marginTop: 16, fontSize: 14 }}
      >
        ⚠️ Demo: Trigger Diesel Theft Alert & Send to WhatsApp (+234 816 353 0782)
      </a>

      <a
        href="https://whatsapp.com."
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', textAlign: 'center', background: '#10b981', color: '#052e16', padding: 14, borderRadius: 10, fontWeight: 800, textDecoration: 'none', marginTop: 10, fontSize: 14 }}
      >
        💬 Request Site Installation Quote on WhatsApp (+234 816 353 0782)
      </a>

      <h3 style={{ marginTop: 20, fontSize: 14, color: '#94a3b8' }}>LIVE EVENT & WHATSAPP ALERT LOG</h3>
      {alerts.map((a, i) => (
        <div key={i} style={{ background: '#1e293b', borderLeft: '4px solid #f59e0b', padding: 10, marginTop: 8, borderRadius: 6, fontSize: 13 }}>
          <b>[{a.time}]</b> {a.msg}
        </div>
      ))}
    </div>
  );
}
