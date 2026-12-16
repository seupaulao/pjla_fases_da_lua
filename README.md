# Fases da Lua

Aplicativo mobile Ionic + React para visualização das fases da Lua, com suporte a localização geográfica, calendário lunar mensal e internacionalização (pt-BR / en).

## Funcionalidades

### Aba 1 — Fase Atual
- Exibe a fase da lua calculada com base na latitude/longitude atual do dispositivo
- Mostra o nome da fase, percentual de iluminação e horários de nascer/ocaso da lua
- Usa a geolocalização do navegador (fallback: Fortaleza, Brasil)

### Aba 2 — Calendário Lunar
- Grade mensal com as fases da lua para cada dia do mês
- Seletor de mês e ano para navegar entre diferentes períodos
- Seletor de localidade com mais de 70 cidades ao redor do mundo
- Destaque visual para o dia atual

### Sistema de Anúncios
- Banner adaptável no rodapé (Google AdMob)
- Modal de vídeo recompensado a cada 5 minutos
- 120 minutos sem anúncios ao assistir o vídeo
- Estado de bloqueio persistente (`localStorage`)

## Stack

| Tecnologia | Versão |
|------------|--------|
| Ionic React | 8 |
| React | 19 |
| Capacitor | 8 |
| TypeScript | 5 |
| Vite | 5 |
| @capacitor-community/admob | 8 |
| suncalc | 2 |
| i18next + react-i18next | |

## Estrutura do Projeto

```
src/
├── App.tsx                     # Tabs + AdsProvider
├── main.tsx                    # Entry point
├── pages/
│   ├── CurrentPhase.tsx/.css   # Tab 1 — fase atual
│   └── MonthlyGrid.tsx/.css    # Tab 2 — calendário lunar
├── components/
│   ├── MoonIcon.tsx/.css       # SVG da fase lunar
│   ├── PhaseCard.tsx/.css      # Card de fase na grade
│   ├── MonthPicker.tsx/.css    # Seletor mês/ano
│   ├── LocationPicker.tsx/.css # Seletor de localidade
│   ├── FinancialHelpModal.tsx  # Modal de recompensa (Ads)
│   └── ... (existente)
├── services/
│   ├── AdMobService.ts         # Serviço AdMob (existente)
│   ├── MoonService.ts          # Cálculos com suncalc
│   └── LocationService.ts      # Geolocalização
├── data/
│   └── locations.ts            # 70 localidades + Haversine
├── i18n/
│   ├── index.ts                # Setup i18next
│   ├── pt-BR.ts                # Traduções português
│   └── en.ts                   # Traduções inglês
├── contexts/
│   └── AdsContext.tsx           # Estado global de anúncios (modificado: 5min)
├── types/
│   ├── admob.types.ts          # Tipos AdMob (existente)
│   └── moon.types.ts           # Tipos do domínio lunar
├── theme/
│   └── variables.css           # Tema pastel
└── config/
    └── admobConfig.ts          # IDs AdMob (existente)
```

## Dados Externos

O arquivo `src/data/locations.ts` foi gerado a partir de `localizacao_ordenada.js` (um nível acima do projeto), contendo:
- Array `locais` com 70 localidades (Brasil, Américas, Europa, Ásia, África, Oceania)
- Coordenadas da localização padrão (`minhaLocalizacao`: Fortaleza)
- Função `calcularDistancia` (fórmula de Haversine)

## Comandos

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run lint         # ESLint
npm run test.unit    # Testes unitários (vitest)
npm run test.e2e     # Testes E2E (Cypress)
```

## Build Android

```bash
npx cap sync android
npx cap copy android
npx cap open android
```

## Configuração AdMob

Edite `src/config/admobConfig.ts` e `capacitor.config.ts` com seus IDs reais do Google AdMob antes de publicar.

## Licença

MIT
