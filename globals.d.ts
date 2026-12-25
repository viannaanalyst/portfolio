// O TypeScript 7 confere import sem nome (TS2882). O Next 16 já declara; o 15 ainda não.
// Só o globals: um "*.css" genérico esconderia os tipos de *.module.css.
declare module '*globals.css' {}
