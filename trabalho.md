# Sistema de Log de Corridas

## Descrição do Projeto
Este projeto é um **sistema de registro de corridas**, que calcula o valor final de cada corrida com base na quilometragem, duração, região, preço base, multiplicador dinâmico e taxa de serviço.

Foi desenvolvido em **HTML, CSS e JavaScript**, aplicando os conceitos de **programação funcional**, como **funções puras**, **imutabilidade** e **funções de ordem superior** (`map`, `filter`, `reduce`).

---

## Funcionalidades

| Requisito | Status | Descrição |
| :--- | :--- | :--- |
| Entrada de dados | ✅ | Formulário com quilometragem, duração, data, horário e região. |
| Preço base | ✅ | Valor fixo definido no código. |
| Cálculo por KM e minuto | ✅ | Feito por funções puras. |
| Multiplicador dinâmico | ✅ | Varia de acordo com a região. |
| Taxa de serviço | ✅ | Percentual fixo aplicado sobre o total. |
| Saída de dados | ✅ | Mostra o total da corrida e os agregados. |
| Imutabilidade | ✅ | Usa `map`, `filter` e `reduce` sem alterar os dados originais. |
| Variáveis em português | ✅ | Nomes claros e padronizados. |

---

## Programação Funcional

O código JavaScript foi escrito de forma funcional, priorizando funções puras e dados imutáveis.

### 🔹 Funções puras e imutabilidade
As funções recebem dados e retornam novos valores, sem alterar variáveis externas.

**Exemplos:**
- `calcularCustoKm(km, precoKm)`
- `calcularCustoDuracao(minutos, precoMinuto)`
- `calcularTotalCorrida(...)`

As listas são manipuladas sem modificar o array original:

```js
corridas = [novaCorrida, ...corridas]; // adiciona nova corrida
corridas = corridas.filter((_, i) => i !== index); // remove corrida
