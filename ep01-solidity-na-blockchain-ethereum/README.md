# EP 01: Solidity na Blockchain Ethereum

Este diretorio contem o codigo em Solidity apresentado no EP 01 da playlist "Curso de Solidity do Zero: Smart Contracts na Ethereum".

Video da playlist: https://www.youtube.com/watch?v=DZuHhjlT_2Q&list=PLJhIdVrlQWrQ&index=2

## Arquivo

### `Counter.sol`

Contrato simples usado para apresentar a estrutura basica de um smart contract em Solidity.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    function increment() public {
        count += 1;
    }
}
```

## O que este codigo mostra

* `SPDX-License-Identifier`: declara a licenca do contrato.
* `pragma solidity ^0.8.24;`: define a versao do compilador Solidity.
* `contract Counter`: declara o contrato.
* `uint256 public count`: cria uma variavel de estado publica do tipo inteiro sem sinal de 256 bits. Por ser `public`, o Solidity gera automaticamente uma funcao de leitura.
* `function increment() public`: funcao publica que altera o estado do contrato, somando 1 ao valor de `count`.

## Observacao

Este e um exemplo introdutorio. No proximo episodio o contrato evolui para o formato usado no fluxo de testes com Foundry.
