/* Zeus va in pensione — icone dei domini e dei segnalini (SVG), usate da print & play e versione PC. */
const EXTRA = {
  fede:     { colore: "#c9970c" },
  ambrosia: { colore: "#2c9fa3" },
  vizio:    { colore: "#6b1d1d" },
  pazienza: { colore: "#6b7280" },
  stella:   { colore: "#e0a800" },
  potere:   { colore: "#4b5563" },
};
const coloreDi = k => (DOMINI[k] || EXTRA[k]).colore;

function glyph(k, c) {
  const W = 'stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  switch (k) {
    case "onda": return `<path ${W} d="M3 9.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>`;
    case "spada": return `<path fill="#fff" d="M12 2.5l2 3v9h-4v-9z"/><path ${W} d="M7 15h10M12 15v4.5"/><circle cx="12" cy="20.8" r="1.4" fill="#fff"/>`;
    case "spiga": return `<path ${W} d="M12 21.5V6"/>` + [[9.4,8.5,-35],[14.6,8.5,35],[9.4,12.5,-35],[14.6,12.5,35],[9.4,16.5,-35],[14.6,16.5,35],[12,4.6,0]]
        .map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2.6" transform="rotate(${r} ${x} ${y})" fill="#fff"/>`).join("");
    case "focolare": return `<path fill="#fff" d="M12 2.5c1 3 5.5 5.2 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.5-4.3 2.6-5.8.3 1.9 1.2 2.9 2.4 3.3-.9-2.7-.6-5.4.5-8z"/>`;
    case "civetta": return `<path fill="#fff" d="M6.5 4.5l2.6 2.4h5.8l2.6-2.4v10a5.5 5.5 0 0 1-11 0z"/><circle cx="9.8" cy="10.6" r="2" fill="${c}"/><circle cx="14.2" cy="10.6" r="2" fill="${c}"/><path fill="${c}" d="M12 12.6l-1 1.8h2z"/>`;
    case "cuore": return `<path fill="#fff" d="M12 20.5s-7.5-4.8-7.5-10.4a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.6-7.5 10.4-7.5 10.4z"/>`;
    case "fede": return `<circle cx="12" cy="12" r="4.2" fill="#fff"/>` + [0,45,90,135,180,225,270,315]
        .map(a => `<path ${W} d="M12 4.2V2.2" transform="rotate(${a} 12 12)"/>`).join("");
    case "ambrosia": return `<path fill="#fff" d="M12 3c3.2 4.6 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.8-6.4 6-11z"/>`;
    case "vizio": return `<path fill="#fff" d="M12 7.6c-3-2.2-7.2-.2-7.2 4.8s3 8 5 8c1 0 1.5-.5 2.2-.5s1.2.5 2.2.5c2 0 5-3 5-8s-4.2-7-7.2-4.8z"/><path ${W} d="M12 7.6c0-2 1-3.4 2.6-4"/>`;
    case "pazienza": return `<path ${W} d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>`;
    case "stella": return `<path fill="#fff" d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>`;
    case "potere": return `<path fill="#fff" d="M13.5 2.5L6 13.5h5l-1.5 8 8-11.5h-5z"/>`;
  }
  return "";
}
function icon(k, mm, unita = "mm") {
  const c = coloreDi(k);
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="width:${mm}${unita};height:${mm}${unita}"><circle cx="12" cy="12" r="12" fill="${c}"/><g transform="translate(3.6 3.6) scale(.7)">${glyph(k, c)}</g></svg>`;
}
