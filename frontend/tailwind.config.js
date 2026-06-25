/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Conserje / front desk nocturno
        ink:    "#14201B",   // verde casi negro (fondo profundo)
        pine:   "#1E3A30",   // verde conserje
        pine2:  "#284E40",
        sage:   "#7FA08C",   // verde apagado para texto secundario
        brass:  "#C8A56A",   // dorado tenue (acento)
        brass2: "#E0C089",
        cream:  "#F6F1E7",   // crema papelería
        cream2: "#EDE6D6",
        linen:  "#FBF8F1",
        wine:   "#7A2E2E",   // estado / peligro
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        tag: "0 1px 2px rgba(20,32,27,.06), 0 8px 24px -12px rgba(20,32,27,.25)",
        lift: "0 12px 40px -16px rgba(20,32,27,.45)",
      },
      borderRadius: {
        tag: "14px",
      },
    },
  },
  plugins: [],
}
