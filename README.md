# Finanças App

Aplicativo mobile de controle financeiro pessoal em **React Native + TypeScript (Expo)**. Cadastre receitas e despesas, veja o saldo atualizado e mantenha o histórico salvo no aparelho.

## Funcionalidades
- Cadastro de receitas e despesas com descrição, valor e categoria
- Cartão de resumo com saldo, total de receitas e total de despesas
- Lista de transações com exclusão individual
- Persistência local com AsyncStorage (os dados ficam no aparelho)

## Stack
- React Native + Expo
- TypeScript
- AsyncStorage
- Arquitetura: telas, componentes, hooks e serviços separados

## Como rodar
```bash
npm install
npm start
```
Depois, leia o QR code com o app Expo Go (Android/iOS) ou pressione `a` para emulador Android / `i` para simulador iOS.

## Estrutura
```
src/
  screens/      # telas do app
  components/   # componentes reutilizáveis
  hooks/        # estado e regras (useTransactions)
  services/     # persistência local
  types/        # tipos compartilhados
```

## Autor
Paulo Geovany da Silva Júnior — [LinkedIn](https://www.linkedin.com/in/paulogeovany)
