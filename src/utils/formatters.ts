// Number formatting utilities for idle/tycoon games

const SUFFIXES = [
  '', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 
  'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg'
];

export function formatNumber(value: number, scientific = false): string {
  if (value === undefined || value === null || isNaN(value)) return '0';
  if (value < 0) return '-' + formatNumber(-value, scientific);
  if (value === 0) return '0';

  if (scientific && value >= 1e6) {
    return value.toExponential(2).replace('+', '');
  }

  if (value < 1000) {
    return value < 10 ? value.toFixed(1).replace(/\.0$/, '') : Math.floor(value).toLocaleString();
  }

  const tier = Math.floor(Math.log10(value) / 3);
  if (tier < SUFFIXES.length) {
    const scale = Math.pow(10, tier * 3);
    const scaled = value / scale;
    return `${scaled.toFixed(2)} ${SUFFIXES[tier]}`;
  }

  return value.toExponential(2).replace('+', '');
}

export function formatTime(seconds: number): string {
  if (seconds < 60) return `${Math.floor(seconds)}s`;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  if (mins < 60) return `${mins}m ${secs}s`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours < 24) return `${hours}h ${remMins}m`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return `${days}d ${remHours}h`;
}
