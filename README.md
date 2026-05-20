# PrettyFlights — Totem de Check-in

Módulo de software embarcado para o totem de check-in de passageiros da companhia aérea **PrettyFlights**.

## Versão

`1.0.0` — Lançamento inicial (Totem de Check-in)

## Funcionalidades

- Leitura de código de reserva / e-ticket
- Validação de documento do passageiro
- Seleção e confirmação de assento
- Emissão de boarding pass (impressão ou QR Code)
- Despacho de bagagem (registro de excesso)

## Fluxo de Desenvolvimento

Este projeto adota a estratégia **GitFlow**. Veja [`gitflow-diretrizes.md`](./gitflow-diretrizes.md) para detalhes.

## Requisitos

- Node.js 20+
- Impressora térmica compatível com ESC/POS

## Instalação

```bash
npm install
npm start
```
