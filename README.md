<div align="center">
  <img src="assets/veny-logo.png" alt="Ilustração de Vênus" width="190" />
  <h1>Veny — Venus Lab</h1>
  <p><strong>Uma janela interativa para o planeta mais quente do Sistema Solar.</strong></p>
  <p>Explore a atmosfera de Vênus, compare mundos rochosos e descubra como a gravidade muda seu peso.</p>
  <p><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /> <img src="https://img.shields.io/badge/status-v1.0.0-FFB47F?style=flat-square" alt="v1.0.0" /></p>
</div>

<p align="center"><img src="assets/veny-preview.png" alt="Prévia da interface do Veny" width="900" /></p>

> Um projeto da família Sunny: ciência espacial em uma experiência acessível, acolhedora e interativa.

## O que é o Veny?

Veny é um pequeno laboratório planetário no navegador. Ele transforma dados de Vênus em comparações claras e uma experiência que convida a explorar. A interface combina uma atmosfera visual quente com conteúdo baseado em dados planetários publicados pela NASA.

## Explore

- **Terra × Vênus:** compare gravidade, pressão atmosférica e temperatura média.
- **Calculadora de gravidade:** escolha uma massa entre 20 e 150 kg e veja a leitura aproximada de uma balança em Vênus.
- **Descobertas rápidas:** conheça a atmosfera rica em dióxido de carbono e o efeito estufa intenso.
- **Visual responsivo:** explore em telas grandes ou no celular, sem conta e sem chamadas a serviços externos.

<p align="center"><img src="assets/veny-demo.gif" alt="Animação da interface e do planeta Vênus no Veny" width="820" /></p>

## A matemática da balança

A calculadora usa a razão entre as gravidades superficiais:

```text
leitura aproximada em Vênus = massa × (8,87 / 9,82)
```

A massa do corpo não muda ao viajar para outro planeta. O valor representa apenas uma leitura equivalente de balança sob a gravidade venusiana.

## Dados de referência

Os valores são aproximados e apresentados para fins educativos. A temperatura e a pressão referem-se à superfície de Vênus; a pressão terrestre indicada é ao nível do mar.

| Propriedade | Terra | Vênus |
| --- | ---: | ---: |
| Gravidade superficial | 9,82 m/s² | 8,87 m/s² |
| Pressão de referência | 1 bar | 92 bar |
| Temperatura média | 15 °C | 464 °C |
| Diâmetro | 12.742 km | 12.104 km |

**Fonte principal:** [NASA/NSSDC — Venus Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html). Os dados podem variar ligeiramente entre referências conforme arredondamento e metodologia.

## Tecnologia

**TypeScript + Vite**: TypeScript mantém os cálculos e interações explícitos, enquanto Vite oferece desenvolvimento rápido e entrega um app estático leve. Não há backend, banco de dados ou dependências de serviços externos em tempo de execução.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para gerar a versão otimizada:

```bash
npm run build
npm run preview
```

## Estrutura

```text
Veny/
├── assets/          # Logo, prévia e GIF demonstrativo
├── src/
│   ├── main.ts      # Interface e calculadora
│   └── style.css    # Tema visual responsivo
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

A interface usa controles nativos do navegador, rótulos associados ao campo de massa e respeita a preferência de movimento reduzido. O cálculo acontece localmente; nenhum dado pessoal é coletado ou enviado.

---

<div align="center"><sub>Feito para explorar Vênus com curiosidade — parte da família Sunny ☀️🌙🌍</sub></div>
