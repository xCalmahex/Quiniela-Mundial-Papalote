export const PP = {
  a: '#0033A0',
  l: '#A8B400',
  n: '#EFA016',
  c: '#009FDA',
  dark: '#00246e',
}

export const AREAS = [
  'PAPALOTE CHAPULTEPEC',
  'PAPALOTE CUERNAVACA',
  'RECAUDACIÓN DE FONDOS',
  'DIRECCIÓN GENERAL',
  'RECURSOS HUMANOS',
  'VENTAS',
  'ESTRATEGIA Y TECNOLOGÍA',
  'ADMINISTRACIÓN Y FINANZAS',
  'MERCADOTECNIA',
  'EXPERIENCIA',
]

export const GROUPS = [
  { id: 'A', teams: [{ id: 'mex', n: 'México', f: '🇲🇽' }, { id: 'rsa', n: 'Sudáfrica', f: '🇿🇦' }, { id: 'kor', n: 'Corea del Sur', f: '🇰🇷' }, { id: 'cze', n: 'Rep. Checa', f: '🇨🇿' }] },
  { id: 'B', teams: [{ id: 'can', n: 'Canadá', f: '🇨🇦' }, { id: 'bih', n: 'Bosnia y Herz.', f: '🇧🇦' }, { id: 'qat', n: 'Catar', f: '🇶🇦' }, { id: 'sui', n: 'Suiza', f: '🇨🇭' }] },
  { id: 'C', teams: [{ id: 'bra', n: 'Brasil', f: '🇧🇷' }, { id: 'mar', n: 'Marruecos', f: '🇲🇦' }, { id: 'hai', n: 'Haití', f: '🇭🇹' }, { id: 'sco', n: 'Escocia', f: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' }] },
  { id: 'D', teams: [{ id: 'usa', n: 'EE.UU.', f: '🇺🇸' }, { id: 'par', n: 'Paraguay', f: '🇵🇾' }, { id: 'aus', n: 'Australia', f: '🇦🇺' }, { id: 'tur', n: 'Turquía', f: '🇹🇷' }] },
  { id: 'E', teams: [{ id: 'ger', n: 'Alemania', f: '🇩🇪' }, { id: 'cuw', n: 'Curazao', f: '🇨🇼' }, { id: 'civ', n: 'C. de Marfil', f: '🇨🇮' }, { id: 'ecu', n: 'Ecuador', f: '🇪🇨' }] },
  { id: 'F', teams: [{ id: 'ned', n: 'Países Bajos', f: '🇳🇱' }, { id: 'jpn', n: 'Japón', f: '🇯🇵' }, { id: 'swe', n: 'Suecia', f: '🇸🇪' }, { id: 'tun', n: 'Túnez', f: '🇹🇳' }] },
  { id: 'G', teams: [{ id: 'bel', n: 'Bélgica', f: '🇧🇪' }, { id: 'egy', n: 'Egipto', f: '🇪🇬' }, { id: 'iri', n: 'Irán', f: '🇮🇷' }, { id: 'nzl', n: 'Nueva Zelanda', f: '🇳🇿' }] },
  { id: 'H', teams: [{ id: 'esp', n: 'España', f: '🇪🇸' }, { id: 'cpv', n: 'Cabo Verde', f: '🇨🇻' }, { id: 'ksa', n: 'Arabia Saudita', f: '🇸🇦' }, { id: 'uru', n: 'Uruguay', f: '🇺🇾' }] },
  { id: 'I', teams: [{ id: 'fra', n: 'Francia', f: '🇫🇷' }, { id: 'sen', n: 'Senegal', f: '🇸🇳' }, { id: 'irq', n: 'Irak', f: '🇮🇶' }, { id: 'nor', n: 'Noruega', f: '🇳🇴' }] },
  { id: 'J', teams: [{ id: 'arg', n: 'Argentina', f: '🇦🇷' }, { id: 'alg', n: 'Argelia', f: '🇩🇿' }, { id: 'aut', n: 'Austria', f: '🇦🇹' }, { id: 'jor', n: 'Jordania', f: '🇯🇴' }] },
  { id: 'K', teams: [{ id: 'por', n: 'Portugal', f: '🇵🇹' }, { id: 'cgo', n: 'R. del Congo', f: '🇨🇩' }, { id: 'uzb', n: 'Uzbekistán', f: '🇺🇿' }, { id: 'col', n: 'Colombia', f: '🇨🇴' }] },
  { id: 'L', teams: [{ id: 'eng', n: 'Inglaterra', f: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }, { id: 'cro', n: 'Croacia', f: '🇭🇷' }, { id: 'gha', n: 'Ghana', f: '🇬🇭' }, { id: 'pan', n: 'Panamá', f: '🇵🇦' }] },
]

export const ALL_TEAMS = GROUPS.flatMap(g => g.teams)
export const getTeam = id => ALL_TEAMS.find(t => t.id === id) || { id: 'tbd', n: 'Por definir', f: '⚽' }
