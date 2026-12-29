const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
export function ascendantLongitudeDeg(lstDeg, latDeg, obliquityDeg = 23.4392911) {
  const ramc = lstDeg * D2R;
  const eps = obliquityDeg * D2R;
  const phi = latDeg * D2R;
  const y = -Math.cos(ramc);
  const x = Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps);
  return ((Math.atan2(y, x) * R2D) % 360 + 360) % 360;
}
export function signFromLongitude(lonDeg) {
  const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const norm = ((lonDeg % 360) + 360) % 360;
  return { sign: signs[Math.floor(norm / 30)], degreeInSign: +(norm % 30).toFixed(2) };
}
