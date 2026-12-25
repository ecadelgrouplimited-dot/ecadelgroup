/** What each reality adds to the street. All of it is drawn once; CSS shows the one in play. */
const r = (() => { let s = 97; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
const drops = Array.from({ length: 150 }, () => { const x = Math.round(r() * 1700), y = Math.round(r() * 640), l = 16 + Math.round(r() * 22); return `M${x} ${y}l${-Math.round(l / 4)} ${l}`; }).join("");

// Real greetings, each in its own script.
const words: [string, string, number, number, number][] = [
  ["Oli otya", "lg", 300, 420, 27], ["Habari", "sw", 546, 392, 30], ["Bonjour", "fr", 822, 430, 25],
  ["Sannu", "ha", 1110, 236, 27], ["ሰላም", "am", 1330, 430, 27], ["مرحبا", "ar", 700, 340, 25], ["Sawubona", "zu", 930, 262, 23],
];
// From the customers' phones to the places they are paying.
const payments = ["M905 536C930 440 860 420 822 478", "M905 536C980 400 1070 430 1110 520", "M905 536C760 380 600 400 548 500", "M905 536C1080 420 1240 420 1290 500"];

export default function Weather() {
  return (
    <>
      <g className="w w-network">
        {[34, 62, 92].map((q, i) => <path key={q} className="w-wave" style={{ animationDelay: `${i * 0.35}s` }} d={`M${1496 - q} ${232 - q * 0.5}Q${1496 - q * 1.35} 232 ${1496 - q} ${232 + q * 0.5}M${1496 + q} ${232 - q * 0.5}Q${1496 + q * 1.35} 232 ${1496 + q} ${232 + q * 0.5}`} stroke="#FF8B78" strokeWidth="4" fill="none" strokeDasharray="7 9" />)}
        {/* the places keep a link to each other, close to the ground */}
        <path d="M306 520Q427 470 548 506T822 500T1110 510T1290 520" stroke="#8FB4FF" strokeWidth="3" fill="none" strokeDasharray="2 12" strokeLinecap="round" className="w-link" />
        {[306, 548, 822, 1110, 1290].map((x) => <circle key={x} cx={x} cy="506" r="6" fill="#B9D0FF" />)}
      </g>
      <g className="w w-rain">
        <g className="w-fall"><path d={drops} stroke="#BFE6E4" strokeWidth="2" opacity="0.5" /><path d={drops} transform="translate(0 -640)" stroke="#BFE6E4" strokeWidth="2" opacity="0.5" /></g>
        <path d="M600 600q60-12 130 0t150 4q-70 16-150 10t-130-14zM1130 606q70-14 160 0t90 6q-60 14-130 8t-120-14zM150 606q50-10 100 0t80 4q-50 10-90 6t-90-10z" fill="#3E6E78" opacity="0.85" />
        <path d="M640 604q50-6 90 0M1180 610q60-7 100 0M180 609q36-5 60 0" stroke="#A7DBDA" strokeWidth="2.5" fill="none" />
      </g>
      <g className="w w-money">
        {payments.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="#F7D774" strokeWidth="2.5" fill="none" strokeDasharray="3 11" strokeLinecap="round" className="w-link" />
            <circle r="8" fill="#FFE48A" className="w-coin" style={{ offsetPath: `path("${d}")`, animationDelay: `${i * 0.7}s` }} />
          </g>
        ))}
      </g>
      <g className="w w-language">
        {words.map(([word, lang, x, y, size], i) => {
          const width = word.length * size * 0.56 + 34;
          return (
            <g key={word} className="w-word" style={{ animationDelay: `${i * 0.16}s` }}>
              <path d={`M${x - width / 2} ${y - size}h${width}v${size * 1.55}h${-width / 2 + 8}l-8 12l-8-12h${-width / 2 + 8}z`} fill="#FFE9D6" />
              <text x={x} y={y + 3} fontSize={size} textAnchor="middle" fill="#43200F" fontWeight="600" lang={lang} style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}>{word}</text>
            </g>
          );
        })}
      </g>
    </>
  );
}
