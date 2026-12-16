import * as SunCalc from 'suncalc';
import type { MoonPhaseData, DayPhase, MoonTimes } from '../types/moon.types';

export function getPhaseName(phase: number): string {
  if (phase < 0.0625) return 'newMoon';
  if (phase < 0.1875) return 'waxingCrescent';
  if (phase < 0.3125) return 'firstQuarter';
  if (phase < 0.4375) return 'waxingGibbous';
  if (phase < 0.5625) return 'fullMoon';
  if (phase < 0.6875) return 'waningGibbous';
  if (phase < 0.8125) return 'lastQuarter';
  return 'waningCrescent';
}

export function getMoonPhase(date: Date): MoonPhaseData {
  const illum = SunCalc.getMoonIllumination(date);
  return {
    fraction: illum.fraction,
    phase: illum.phase,
    phaseName: getPhaseName(illum.phase),
    angle: illum.angle,
  };
}

export function getMonthPhases(year: number, month: number): DayPhase[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const phases: DayPhase[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day, 12, 0, 0);
    phases.push({
      day,
      date,
      phase: getMoonPhase(date),
    });
  }

  return phases;
}

export function getMoonTimesForDate(date: Date, lat: number, lng: number): MoonTimes {
  const times = SunCalc.getMoonTimes(date, lat, lng);
  return {
    rise: times.rise || null,
    set: times.set || null,
  };
}

export function formatMoonTime(date: Date | null): string {
  if (!date) return '--:--';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
