const icons = {
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  chart: "M4 19v-6m7 6V5m7 14V9M2 22h20",
  help: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01",
  right: "M4 12h16m-7-7 7 7-7 7",
  left: "M20 12H4m7 7-7-7 7-7",
  clock: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2",
  paper: "M8 5H5v17h14V5h-3M8 3h8v4H8ZM9 12h6m-6 5h4",
  flag: "M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0",
  close: "M5 5l14 14M5 19 19 5",
  check: "M4 12l5 5L20 6",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  bolt: "M12 2 3 14h8l-2 8 12-13h-8l4-7z",
  coffee: "M3 9h14v6q0 6-7 6t-7-6ZM17 10h2a3 3 0 0 1 0 6h-2M7 2v3m6-3v3",
  save: "M3 3h15l3 3v15H3zM8 3v6h8V3M7 21v-8h10v8",
  infinity: "M12 12C6 1 1 7 1 12s5 11 11 0 11-5 11 0-5 11-11 0",
};
function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`;
}
const drawings = [
  `<g transform="rotate(39 62 55)">
<path fill="#f44e35" d="M46 52Q20 62 26 91l23-13h25l22 13Q103 63 76 52Z"/>
<path fill="white" d="M46 78Q31 34 61 5q31 30 14 73Z"/>
<path fill="#c4c5f2" stroke="none" d="M68 24Q78 48 63 76h11q10-30-6-52"/>
<path fill="#ff5434" d="M46 28q5-13 15-23 10 10 15 23Z"/>
<circle cx="61" cy="47" r="11" fill="#272435"/><circle cx="61" cy="47" r="7" fill="#69dffc" stroke-width="1.8"/>
<path stroke="white" d="M57 46l3-3"/>
<path fill="#ffc01c" d="M50 84q-3 15 11 26 14-11 10-26Z"/><path stroke="none" fill="#ff652a" d="M56 86h10l-5 15Z"/>
<path d="M48 78h26v7H48Z" fill="#59516e"/></g>
<path d="M13 85 2 94m35 5-8 9m14-84 6-10"/>`,
  `<g transform="rotate(-10 58 60)">
<circle cx="54" cy="62" r="42" fill="#be2826"/><circle cx="60" cy="62" r="42" fill="#ff5749"/>
<circle cx="60" cy="62" r="32" fill="white"/><circle cx="60" cy="62" r="22" fill="#ff5749"/>
<circle cx="60" cy="62" r="12" fill="white"/></g>
<path fill="#ffdd31" d="M61 62 91 26l2-14 15-9-1 13 14 1-13 14-12 1Z"/>
<path d="m61 62 46-46m-15 10 4 6M10 23l11 7M27 10l4 10m74 55 11 2"/>`,
  `<path fill="#ffd52b" d="M52 66 59 6l3 1-7 60Z"/>
<path fill="#ff543f" d="M62 8q13-8 26 0t24 2l-10 14 6 14q-11 6-24-2t-25-1Z"/>
<path fill="white" d="M72 20l6 6 10-10"/>
<path fill="#6b6da9" d="M4 99 34 55l9 8 11-21 22 28 12-16 35 45Z"/>
<path fill="#3d3d69" d="M54 42 36 99h28l12-29-22-28Zm34 12 5 45h30Z"/>
<path fill="white" d="m34 55 9 8 11-21 21 27-12-3-5 9-9-11-9 13-8-7-11 4Zm54-1 16 21-12-4-5 6-7-11Z"/>
<path d="M46 23 32 17m10 17H27m23-21-5-8"/>`,
  `<g transform="rotate(10 62 56)">
<path fill="#ffad21" fill-rule="evenodd" d="M42 22H8q0 42 39 42ZM33 31H18q1 19 20 24ZM83 22h33q0 42-39 42ZM92 31h14q-1 19-20 24Z"/>
<path fill="#ffb51e" d="M55 63q3 22-12 25v5h38v-5Q66 85 69 63Z"/>
<path fill="#ffe032" d="M29 16h66Q92 70 62 70T29 16"/>
<path stroke="none" fill="#ffad19" d="M85 22h8Q90 70 57 68q22-7 28-46"/>
<path stroke="white" stroke-width="5" d="M38 25q0 9 5 18"/>
<rect fill="#ffcc2c" x="25" y="9" width="74" height="10" rx="4"/>
<path fill="#fff6be" d="m62 26 5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1Z"/>
<path fill="#554260" d="M38 91h48l4 13H34Z"/><path stroke="#ffdf35" d="M52 97h20"/></g>
<path d="M13 7l8 7M5 17l10 3m84 52 10 7"/>`,
];
function illustration(i) {
  return `<svg viewBox="-22 0 166 112" class="drawing" aria-hidden="true" stroke="#191423" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4" fill="none"><path fill="#fff" stroke-width="2.6" d="M1 38q1 10 9 11-8 2-9 12-2-10-10-12 8-1 10-11ZM122 40q1 8 8 10-7 1-8 9-1-8-8-9 7-2 8-10Z"/>${drawings[i]}</svg>`;
}
// All diagrams supplement the full original question. Unscaled curves are schematic.
function chart(id) {
  const violet = "#6721bb",
    green = "#027651",
    orange = "#c4430a";
  const line = (points, color = violet) =>
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3"/>`;
  const text = (x, y, name, color = "#201832") =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="13" font-weight="800">${name}</text>`;
  const rect = (x, y, w, h, fill) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  let content = line("25,15 25,151 350,151", "#9990ad");
  switch (id) {
    case "1-91":
      content +=
        line("25,31 345,151", green) +
        line("25,31 185,41 281,71") +
        text(34, 25, "60") +
        text(175, 33, "55") +
        text(276, 62, "40") +
        text(80, 115, "Idéal", green) +
        text(25, 170, "J0") +
        text(178, 170, "J5") +
        text(274, 170, "J8") +
        text(325, 170, "J10");
      break;
    case "1-166":
    case "4-73":
      content +=
        line("25,146 75,138 125,115 170,80 210,46 260,29", orange) +
        text(270, 34, "AC", orange) +
        line("25,146 75,142 125,126 170,100 210,67 260,52", green) +
        text(270, 57, "PV", green) +
        line("25,146 75,144 125,135 170,120 210,90 260,75") +
        text(270, 82, "EV");
      break;
    case "2-91":
    case "4-21":
      content +=
        line("25,80 125,60 225,40 325,20") +
        line("25,140 125,120 225,100 325,80", green) +
        text(35, 43, "Périmètre", violet) +
        text(52, 100, "Terminé", green) +
        text(276, 170, "Sprints →");
      break;
    case "3-91":
      content +=
        '<path fill="#d3b4ff" d="M27 147V110L335 18V147Z"/><path fill="#8ce2be" d="M27 149V135L335 107V149Z"/>' +
        text(208, 83, "En cours") +
        text(208, 137, "Terminé") +
        text(230, 170, "Semaines →");
      break;
    case "3-123":
      content +=
        rect(27, 34, 78, 115, "#c6a3f5") +
        rect(105, 34, 231, 115, "#e5e2ed") +
        line("27,149 105,48 336,20") +
        text(71, 28, "78 %") +
        text(41, 125, "3 causes") +
        text(166, 125, "9 autres causes") +
        text(275, 17, "100 %");
      break;
    case "3-164":
      content +=
        line("25,25 325,25", orange) +
        line("25,135 325,135", orange) +
        line("25,80 325,80", green) +
        text(235, 98, "Moyenne", green) +
        line("48,60 90,40 132,66 174,47 216,56 258,38 300,58") +
        [60, 40, 66, 47, 56, 38, 58]
          .map(
            (y, i) =>
              `<circle cx="${48 + i * 42}" cy="${y}" r="4" fill="${violet}"/>`,
          )
          .join("");
      break;
    case "4-42":
      content =
        line("12,86 49,36 188,36 239,86 339,86") +
        line("12,86 49,136 188,136 239,86") +
        [
          [47, 36, "A · 5 j"],
          [155, 36, "B · 3 j"],
          [47, 136, "C · 4 j"],
          [155, 136, "D · 6 j"],
          [262, 86, "E · 2 j"],
        ]
          .map(
            ([x, y, t]) =>
              rect(x, y - 17, 56, 34, "#deccff") + text(x + 6, y + 5, t),
          )
          .join("");
      break;
    case "4-104":
      content +=
        line("25,42 151,42 285,57 327,142") +
        text(38, 30, "Travail restant") +
        text(130, 170, "J3") +
        text(254, 170, "Fin du sprint");
      break;
    case "4-135":
      content +=
        text(38, 37, "Planning initial") +
        rect(38, 45, 184, 22, green) +
        text(38, 92, "Décalage de 5 jours") +
        rect(88, 100, 184, 22, orange);
      break;
    case "4-162":
      content +=
        line("25,149 85,144 124,135 150,119 174,99 210,54 250,30 335,20") +
        line("25,99 174,99 174,149", green) +
        text(35, 91, "40 %", green) +
        text(129, 169, "Date prévue") +
        text(34, 20, "Probabilité cumulée");
      break;
  }
  return `<svg class="plot" aria-hidden="true" viewBox="0 0 370 200">${content}${text(25, 192, "Schéma illustratif", "#716581")}</svg>`;
}
