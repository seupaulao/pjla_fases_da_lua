# Prompt Final — myAds (Esqueleto Financeiro)

## Requisitos implementados

- **Banner bottom**: banner adaptável no rodapé usando `@capacitor-community/admob`
- **Modal de ajuda financeira** a cada 10 minutos (`IonModal`):
  1. Mensagem: "Veja o video e ganhe 120 minutos sem Ads"
  2. Botão "Ver" — fonte branca negrito, fundo azul (`#3880ff`)
  3. Botão "Fechar" — fonte branca negrito, fundo vermelho (`#eb445a`)
  4. "Fechar" → modal fecha, timer de 10 min reinicia
  5. "Ver" → vídeo-recompensa → toast "Você ganhou 120 minutos sem ADS" → banner + modal desabilitados por 120 min
  6. Após 120 min → banner reaparece, timer de 10 min reinicia
- **Persistência**: estado de bloqueio salvo em `localStorage` (sobrevive a reinícios do app)
- **App-wide**: modal e banner funcionam em qualquer tela

## Stack

- Ionic React 8
- React 19
- Capacitor 8
- @capacitor-community/admob 8

## Arquivos criados

| Arquivo | Descrição |
|---------|-----------|
| `src/contexts/AdsContext.tsx` | Provider com estado global de bloqueio, timer de 10 min e funções de controle |
| `src/components/FinancialHelpModal.tsx` | Modal de ajuda financeira com botões Ver/Fechar |
| `src/components/FinancialHelpModal.css` | Estilos do modal |

## Arquivos modificados

| Arquivo | Alteração |
|---------|-----------|
| `src/App.tsx` | Envolvido com `AdsProvider`, adicionado `FinancialHelpModal` |
| `src/services/AdMobService.ts` | Adicionados `setBlockedUntil`, `isBlocked`, `getBlockedUntil`; `showBanner` respeita bloqueio |
| `src/hooks/useAdMob.ts` | Exportadas `setBlockedUntil`, `isBlocked`, `getBlockedUntil` |
| `src/types/admob.types.ts` | `AdMobHookReturn` atualizado com novas funções |
