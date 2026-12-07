<div align="center">
  <img src="assets/veny-logo.png" alt="Ilustração de Vênus" width="175" />
  <h1>Veny — Venus Lab</h1>
  <p><strong>Explore Vênus. Compare mundos. Descubra o que a gravidade muda.</strong></p>
  <p>Um laboratório planetário interativo, agora com comparação direta da força gravitacional.</p>
  <p><img src="https://img.shields.io/badge/release-v1.1.0-FFB47F?style=flat-square" alt="Versão 1.1.0" /> <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /></p>
</div>

<p align="center"><img src="assets/veny-preview.png" alt="Prévia do laboratório Veny" width="900" /></p>

<p align="center"><img src="assets/veny-demo.gif" alt="Animação da calculadora comparando gravidade e peso na Terra e em Vênus" width="820" /></p>

> Mais um mundo para explorar na família Sunny: ciência planetária em uma experiência acolhedora e interativa.

## O que há no Veny?

Veny é um laboratório planetário no navegador. Compare condições de Terra e Vênus, explore fatos sobre a atmosfera do planeta e experimente como a gravidade superficial afeta a leitura de uma balança.

## Novidades da versão 1.1.0

- Digite sua massa ou ajuste o controle deslizante, com uma faixa ampliada de **1 a 300 kg**.
- Use valores rápidos de **50, 70, 100 e 150 kg**.
- Compare a força gravitacional estimada na Terra e em Vênus, em newtons.
- Veja a leitura equivalente de uma balança venusiana mudar junto com sua entrada.
- README reestruturado e GIF refeito para mostrar a calculadora em uso.

## Explore

- **Terra × Vênus:** compare gravidade, pressão superficial e temperatura média.
- **Calculadora de gravidade:** teste uma massa e observe a leitura equivalente e a força em newtons.
- **Descobertas rápidas:** conheça a atmosfera rica em dióxido de carbono e o efeito estufa intenso.
- **Layout responsivo:** explore em computador e celular, sem conta ou serviços externos em tempo de execução.

## A matemática por trás da comparação

O peso é a força gravitacional sobre uma massa. Para a massa `m`, a força é `F = m × g`. A leitura equivalente de uma balança calibrada na Terra é estimada pela razão entre as gravidades superficiais:

```text
força na Terra (N)  = massa (kg) × 9,82 m/s²
força em Vênus (N)  = massa (kg) × 8,87 m/s²
leitura equivalente = massa × (8,87 / 9,82) ≈ massa × 0,903
```

A massa corporal não muda entre os planetas; a força gravitacional, sim. A leitura em kg é uma equivalência de balança, não uma alteração da massa.

## Dados de referência

Valores aproximados para fins educativos. Pressão e temperatura referem-se à superfície de Vênus; a pressão terrestre é ao nível do mar.

| Propriedade | Terra | Vênus |
| --- | ---: | ---: |
| Gravidade superficial | 9,82 m/s² | 8,87 m/s² |
| Pressão de referência | 1 bar | 92 bar |
| Temperatura média | 15 °C | 464 °C |
| Diâmetro | 12.742 km | 12.104 km |

Fonte principal: [NASA/NSSDC — Venus Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html). Valores podem variar ligeiramente entre referências conforme arredondamento e metodologia.

## Tecnologia

**TypeScript + Vite** mantém os cálculos tipados e gera uma aplicação web estática leve. As interações são executadas no navegador; não há backend, banco de dados ou chave de API.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Build e pré-visualização:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
Veny/
├── assets/          # Logo, prévia e GIF demonstrativo
├── src/
│   ├── main.ts      # Interface e cálculos da comparação
│   └── style.css    # Tema visual responsivo
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

Os campos têm rótulos associados, os atalhos são botões acessíveis por teclado e a animação decorativa respeita a preferência de movimento reduzido. O cálculo acontece localmente; nenhum dado pessoal é coletado ou enviado.

---

<div align="center"><sub>Feito para explorar Vênus com curiosidade — parte da família Sunny ☀️🌙🌍</sub></div>
