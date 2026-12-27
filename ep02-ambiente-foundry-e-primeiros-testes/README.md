# EP 02: Configurando o Ambiente com Foundry e Primeiros Testes

Este diretorio contem os codigos em Solidity apresentados no EP 02 da playlist "Curso de Solidity do Zero: Smart Contracts na Ethereum".

Video da playlist: [https://youtu.be/3EJ_Ps3TtOw?si=7wg03wrCNxC7hJYL](https://youtu.be/3EJ_Ps3TtOw?si=7wg03wrCNxC7hJYL)

## Estrutura

O projeto `meu-primeiro-contrato/` segue a estrutura apresentada no video:

```text
meu-primeiro-contrato/
├── src/           # seus contratos (.sol)
├── test/          # testes automatizados (.t.sol)
├── script/        # scripts de deploy (.s.sol)
├── lib/           # dependencias (forge-std)
└── foundry.toml   # configuracoes do projeto
```

Arquivos de codigo incluidos neste repositorio:

* `meu-primeiro-contrato/src/Counter.sol`
* `meu-primeiro-contrato/test/Counter.t.sol`
* `meu-primeiro-contrato/script/Counter.s.sol`
* `meu-primeiro-contrato/foundry.toml`

## Contrato: `src/Counter.sol`

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public number;

    function setNumber(uint256 newNumber) public {
        number = newNumber;
    }

    function increment() public {
        number++;
    }
}
```

O que este contrato faz:

* `number`: variavel de estado publica que armazena um numero inteiro sem sinal.
* `setNumber(uint256 newNumber)`: define um valor para `number`.
* `increment()`: soma 1 ao valor atual de `number`.

## Teste: `test/Counter.t.sol`

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Counter} from "../src/Counter.sol";

contract CounterTest is Test {
    Counter public counter;

    function setUp() public {
        counter = new Counter();
        counter.setNumber(0);
    }

    function test_Increment() public {
        counter.increment();
        assertEq(counter.number(), 1);
    }
}
```

O que este teste mostra:

* `import {Test} from "forge-std/Test.sol";`: importa a base de testes do Foundry.
* `setUp()`: executa antes de cada teste para preparar o estado inicial.
* `test_Increment()`: chama `increment()` e valida o resultado.
* `assertEq(counter.number(), 1);`: confirma que o valor final e 1.

## Como rodar localmente

Com o Foundry instalado:

```bash
cd meu-primeiro-contrato
forge install foundry-rs/forge-std --no-git
forge test -vvv
```

Se voce quiser gerar a estrutura completa do Foundry do zero, tambem pode usar:

```bash
forge init meu-primeiro-contrato
```
