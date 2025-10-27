# Sistema de Log de Corridas - Trabalho de Programação Funcional

## Descrição do Projeto

Este projeto implementa um **Sistema de Log de Corridas** que calcula o preço final de cada corrida com base em fatores como quilometragem, duração, preço base, multiplicador dinâmico por região e uma taxa de serviço.

O sistema foi desenvolvido em **HTML, CSS e JavaScript** (linguagem escolhida para aplicação dos conceitos de Programação Funcional) para atender aos requisitos do trabalho de Programação Funcional, com foco na utilização de **Funções Puras**, **Imutabilidade** e **Funções de Ordem Superior** (`map`, `filter`, `reduce`).

## Requisitos do Tema (3) - Log de Corridas

| Requisito | Status | Implementação |
| :--- | :--- | :--- |
| **Entrada** | ✅ Atendido | Formulário para inserir KM, Duração, Data, Horário e Região. |
| **Preço Base** | ✅ Atendido | Definido como constante em `logica.js`. |
| **Preço por Km/Minuto** | ✅ Atendido | Funções puras `calcularCustoKm` e `calcularCustoDuracao`. |
| **Multiplicador Dinâmico** | ✅ Atendido | Constante `multiplicadoresDinamicos` e função pura `obterMultiplicadorDinamico`. |
| **Taxa Fixa de Serviço** | ✅ Atendido | Definido como constante em `logica.js` e calculado por `calcularTaxaServico`. |
| **Saída** | ✅ Atendido | Exibição do total por corrida e agregados (total de corridas, km, duração e receita). |
| **Invariantes** | ✅ Atendido | Garantido pela função `calcularTotalCorrida` (`Math.max(0, total)`). |
| **Variáveis em Português** | ✅ Atendido | Todas as variáveis e nomes de funções estão em português. |
| **Sem Comentários de IA** | ✅ Atendido | Nenhum comentário gerado por ferramentas de IA. |

## Aplicação da Programação Funcional

O código JavaScript (`logica.js` e `funcoes-ordem-superior.js`) foi estruturado para maximizar a aplicação dos conceitos de Programação Funcional, conforme exigido pelo trabalho.

### 1. Funções Puras e Imutabilidade

Todas as funções de cálculo e validação são **puras**. Elas dependem apenas de seus argumentos de entrada e não causam efeitos colaterais (não modificam o estado global ou variáveis externas).

*   **Exemplos de Funções Puras:**
    *   `validarNumeroPositivo(valor)`: Retorna `true` ou `false` sem modificar nada.
    *   `calcularCustoKm(quilometragem, precoPorKm)`: Apenas realiza o cálculo.
    *   `calcularTotalCorrida(...)`: Recebe os dados e parâmetros e retorna um novo objeto com os detalhes do cálculo, sem alterar os dados de entrada.

A **Imutabilidade** é respeitada ao longo do código:
*   As constantes de preço (`parametrosPreco`, `multiplicadoresDinamicos`) são imutáveis.
*   A lista de corridas (`corridasRegistradas`) é tratada como imutável. Ao adicionar uma nova corrida, é criado um **novo array** usando o *spread operator* (`corridasRegistradas = [corrida, ...corridasRegistradas]`).
*   Ao remover uma corrida, a função `removerCorrida` utiliza `filter` para retornar um **novo array** sem o item removido.

### 2. Funções de Ordem Superior

O projeto utiliza amplamente as funções de ordem superior nativas do JavaScript (`map`, `filter`, `reduce`) para manipulação de listas, garantindo a aplicação do conceito:

*   **`reduce`:** Utilizado na função `calcularAgregados` para percorrer a lista de corridas e acumular os totais (quilometragem, duração, receita total) em um único objeto de resumo.
    ```javascript
    const resultado = corridas.reduce((acumulador, corrida) => { /* ... */ }, { /* valor inicial */ });
    ```
*   **`filter`:** Utilizado na função `removerCorrida` para criar um novo array sem o elemento a ser removido (garantindo imutabilidade) e nas funções de filtragem em `funcoes-ordem-superior.js` (ex: `filtrarCoridasPorRegiao`).
*   **`map`:** Utilizado na função `atualizarTabelaCorridas` para transformar o array de objetos de corrida em um array de strings HTML, e na função `mapearCoridasParaResumo` (em `funcoes-ordem-superior.js`) para transformar o formato dos dados.

## Estrutura do Projeto

```
/log-corridas
├── index.html       // Estrutura e Interface (HTML/CSS)
├── logica.js        // Lógica principal, Funções Puras de Cálculo e Manipulação do DOM
├── funcoes-ordem-superior.js // Funções de Ordem Superior para análises e filtros
└── README.md        // Este arquivo
```

## Instruções de Execução

1.  **Servidor Web:** Este é um projeto web estático. Para executá-lo, você precisa de um servidor web local (como Live Server, `http-server` do Node.js, ou o próprio servidor do PHP).
2.  **Navegação:** Abra o arquivo `index.html` em qualquer navegador moderno.
3.  **Uso:**
    *   Insira os dados da corrida (Data, Horário, Região, Quilometragem e Duração).
    *   Clique em **"Adicionar Corrida"**.
    *   O sistema calculará o total da corrida (preço base + km + minuto + dinâmica + taxa de serviço) e atualizará o histórico e os agregados.
    *   O botão **"Remover"** em cada linha do histórico permite excluir a corrida e recalcular os agregados.

## Exemplos de Entrada e Saída

### Parâmetros Fixos:
*   Preço Base: R$ 5,00
*   Preço por KM: R$ 2,50
*   Preço por Minuto: R$ 0,50
*   Taxa de Serviço: 15%

### Exemplo 1: Corrida Simples (Centro - Multiplicador 1.0x)

| Entrada | Valor |
| :--- | :--- |
| Região | Centro (1.0x) |
| Quilometragem | 5 km |
| Duração | 10 minutos |

**Cálculo:**
1.  Custo KM: 5 km * R$ 2,50 = R$ 12,50
2.  Custo Minuto: 10 min * R$ 0,50 = R$ 5,00
3.  Subtotal (Base + KM + Minuto): R$ 5,00 + R$ 12,50 + R$ 5,00 = R$ 22,50
4.  Subtotal com Dinâmica (x1.0): R$ 22,50 * 1.0 = R$ 22,50
5.  Taxa de Serviço (15%): R$ 22,50 * 0.15 = R$ 3,375
6.  **Total Final:** R$ 22,50 + R$ 3,375 = **R$ 25,88** (arredondado)

### Exemplo 2: Corrida com Dinâmica (Aeroporto - Multiplicador 1.5x)

| Entrada | Valor |
| :--- | :--- |
| Região | Aeroporto (1.5x) |
| Quilometragem | 15 km |
| Duração | 30 minutos |

**Cálculo:**
1.  Custo KM: 15 km * R$ 2,50 = R$ 37,50
2.  Custo Minuto: 30 min * R$ 0,50 = R$ 15,00
3.  Subtotal (Base + KM + Minuto): R$ 5,00 + R$ 37,50 + R$ 15,00 = R$ 57,50
4.  Subtotal com Dinâmica (x1.5): R$ 57,50 * 1.5 = R$ 86,25
5.  Taxa de Serviço (15%): R$ 86,25 * 0.15 = R$ 12,9375
6.  **Total Final:** R$ 86,25 + R$ 12,9375 = **R$ 99,19** (arredondado)

