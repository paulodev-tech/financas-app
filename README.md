# Finanças App

Aplicativo mobile de controle financeiro pessoal em **React Native + TypeScript (Expo)**. Cadastre receitas e despesas, veja o saldo atualizado e mantenha o histórico salvo no aparelho.

## Funcionalidades
- Cadastro de receitas e despesas com descrição, valor e categoria
- Cartão de resumo com saldo, total de receitas e total de despesas
- Lista de transações com exclusão individual
- Busca por descrição ou categoria (sem diferenciar acentos) e filtro por tipo: todas, receitas ou despesas
- Ordenação da lista combinável com busca e filtro: mais recentes (padrão), mais antigas, maior valor ou menor valor
- Resumo de despesas por categoria no topo da lista: total, participação percentual e barra proporcional, acompanhando a busca e o filtro atuais
- Comparativo do mês atual com o mês anterior no topo da lista: receitas, despesas e saldo dos dois meses, com a variação percentual de cada um
- Persistência local com AsyncStorage (os dados ficam no aparelho)
- Validação do formulário com mensagem de erro visível (valor aceita formatos como `1.234,56`)
- Acessibilidade: rótulos nos campos e botões para leitores de tela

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
  utils/        # conversão de valores digitados, filtros, ordenação, resumo por categoria e comparativo mensal
```

## Autor
Paulo Geovany da Silva Júnior — [LinkedIn](https://www.linkedin.com/in/paulogeovany)
