import type { Location } from '../types/moon.types';
import { locais, calcularDistancia, minhaLocalizacao } from '../data/locations';

export async function getCurrentPosition(): Promise<Location> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(minhaLocalizacao);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          nome: 'Localização Atual',
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        resolve(minhaLocalizacao);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

export function getLocaisOrdenados(lat: number, lng: number): Location[] {
  const origem: Location = { nome: 'current', lat, lng };
  return locais
    .map(local => ({
      ...local,
      distancia: calcularDistancia(origem, local),
    }))
    .sort((a, b) => (a.distancia || 0) - (b.distancia || 0));
}
