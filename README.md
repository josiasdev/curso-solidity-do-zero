# Curso de Solidity do Zero: Smart Contracts na Ethereum

Este repositorio contem apenas os codigos em Solidity apresentados nos videos da playlist "Curso de Solidity do Zero: Smart Contracts na Ethereum" do canal JosiasDevWeb3.0.

Canal no YouTube: https://www.youtube.com/@josiasdevweb3.0  
Playlist no YouTube: https://youtube.com/playlist?list=PLJhIdVrlQWrQ&si=Hlm7nzIdbfhm23os

## Episodios e codigos

### EP 01: Solidity na Blockchain Ethereum

Pasta: `ep01-solidity-na-blockchain-ethereum/`

Codigo apresentado no video:

* `Counter.sol`: primeiro contrato inteligente em Solidity, com uma variavel de estado publica (`count`) e uma funcao (`increment`) que soma 1 ao contador.

Conceitos mostrados no video:

* Licenca SPDX
* Versao do compilador com `pragma solidity`
* Declaracao de contrato com `contract`
* Variavel de estado `uint256 public`
* Funcao publica que altera o estado

### EP 02: Configurando o Ambiente com Foundry e Primeiros Testes

Pasta: `ep02-ambiente-foundry-e-primeiros-testes/`

Codigos apresentados no video:

* `src/Counter.sol`: contrato Counter usado no projeto Foundry, com `number`, `setNumber` e `increment`.
* `test/Counter.t.sol`: teste automatizado em Solidity usando `forge-std/Test.sol`, com `setUp`, `test_Increment` e `assertEq`.

Conceitos mostrados no video:

* Estrutura basica de projeto Foundry (`src/` e `test/`)
* Importacao de bibliotecas e contratos
* Testes escritos em Solidity
* Execucao com `forge test -vvv`

## Como executar o teste do EP 02

Com o Foundry instalado:

```bash
cd ep02-ambiente-foundry-e-primeiros-testes
forge init --force --no-git .
forge test -vvv
```

Observacao: o comando `forge init` cria a estrutura completa do Foundry (incluindo dependencias como `forge-std`) caso voce queira rodar o teste localmente.

## Autor

Josias Batista  
GitHub: https://github.com/josiasdev  
Canal: https://www.youtube.com/@josiasdevweb3.0
