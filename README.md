# Front-end Teste X-Brain

Projeto desenvolvido para o teste técnico de estagio em desenvolvimento front-end.

## Desafio

O objetivo deste projeto e reproduzir as telas fornecidas no material de design e implementar o fluxo de compra com as seguintes etapas:

- Página de produtos;
- Seleção de quantidade por produto;
- Preenchimento dos dados do cliente;
- Finalização da compra;
- Exibição da tela de sucesso com nome do cliente e valor total;
- Opção de iniciar uma nova compra.

## O que o teste pede

Este projeto foi construido seguindo os requisitos principais do desafio:

- Interface responsiva com base nos layouts fornecidos;
- Formulario com validacoes adequadas;
- Personalização visual dos componentes para ficar proximo do design;
- Armazenamento dos dados no browser, sem necessidade de backend;
- Uso obrigatório de ReactJS, Material-UI, JavaScript, Redux, Redux-Form e React Router.

## Como o projeto funciona

Na pagina inicial, o usuario visualiza a lista de produtos e pode escolher a quantidade desejada de cada item.

Depois disso, o usuario preenche o formulario com nome, email e sexo. Ao finalizar a compra, os dados do pedido sao salvos no estado global e no `localStorage`, e a aplicacao redireciona para a tela de sucesso.

Na pagina de finalizacao, sao exibidos:

- Nome do cliente;
- Valor total da compra;
- Botão para iniciar uma nova compra.

Ao clicar em "Iniciar nova compra", o pedido atual e limpo e o usuario volta para a pagina de produtos.

## Tecnologias utilizadas

```ReactJS```  
```JavaScript```  
```Material-UI```  
```Redux```  
```Redux-Form```  
```React Router DOM```  
```Vite```

## Estrutura principal

- `src/pages/ProductsPage.jsx`: tela principal com catalogo, seleção de produtos e formulario;
- `src/pages/SuccessPage.jsx`: tela de confirmação da compra;
- `src/components/`: componentes reutilizaveis da interface;
- `src/store/`: actions, reducers e configuracao do estado global;
- `src/utils/storage.js`: persistencia de dados no `localStorage`.

## Como rodar o projeto

Na raiz do projeto, execute:

```bash
npm install
npm run dev
```

Depois abra no navegador o endereco exibido no terminal. Normalmente:

```bash
http://localhost:5173
```

## Build de produção

Para gerar a versao final do projeto:

```bash
npm run build
```

Para visualizar localmente o build gerado:

```bash
npm run preview
```

## Observação

Nao e necessario backend para executar este projeto. Os dados da compra sao mantidos no proprio navegador.

# Autores

[<img src="foto_autor/autor.jpg" width=130><br><sub>Guilherme Henrique Silva</sub>](https://github.com/Guilherme-Henr-Silva)