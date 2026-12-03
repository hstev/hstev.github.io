import { $ } from '../lib/dom.js';

/* retroiluminación: se apaga tras 90 s sin actividad (teclas, clics, ratón, scroll o toques) */
const IDLE_MS = 90000;
let timer;

export function resetIdle() {
  clearTimeout(timer);
  timer = setTimeout(() => $('lcd').classList.add('dim'), IDLE_MS);
}

/* devuelve true si la pulsación solo sirvió para encender la pantalla */
export function wake() {
  resetIdle();
  const lcd = $('lcd');
  if (lcd.classList.contains('dim')) { lcd.classList.remove('dim'); return true; }
  return false;
}

/* mover el ratón, hacer scroll o tocar la pantalla mantiene la luz encendida (y la enciende si estaba apagada) */
export function watchActivity() {
  let last = 0;
  const onActivity = () => {
    const now = Date.now();
    if (now - last < 500) return; // no reprogramar el temporizador en cada píxel
    last = now;
    resetIdle();
    $('lcd').classList.remove('dim');
  };
  ['pointermove', 'wheel', 'touchstart', 'scroll'].forEach(ev =>
    document.addEventListener(ev, onActivity, { passive: true, capture: true }));
}
