# Curso de Solidity do Zero: Smart Contracts na Ethereum

Material da playlist "Curso de Solidity do Zero: Smart Contracts na Ethereum" do canal JosiasDevWeb3.0.

Canal no YouTube: https://www.youtube.com/@josiasdevweb3.0  
Playlist no YouTube: https://youtube.com/playlist?list=PLJhIdVrlQWrQ&si=Hlm7nzIdbfhm23os

## Sobre

Este repositorio reune os projetos usados na producao dos videos da playlist, incluindo roteiros, cenas em Remotion e arquivos de apoio de cada episodio.

## Episodios

| Episodio | Titulo | Pasta |
|---|---|---|
| EP 01 | Solidity na Blockchain Ethereum | `ep01-solidity-ethereum/` |
| EP 02 | Configurando o Ambiente com Foundry e Primeiros Testes | `ep02-ambiente-foundry/` |

## Estrutura de cada episodio

Cada pasta de episodio contem:

* `src/`: composicao Remotion (cenas, componentes e tema)
* `public/audio/`: audios narrados usados no render
* `audio/`: roteiros e arquivos de geracao de audio
* `src/timing.json`: sincronizacao das cenas com a duracao real dos audios

## Como renderizar um episodio

Dentro da pasta do episodio:

```bash
npm install
npx remotion render src/index.ts <CompositionId> out/video.mp4
```

Exemplos:

```bash
# EP 01
cd ep01-solidity-ethereum
npm install
npx remotion render src/index.ts SolidityEp01 out/ep01-solidity-ethereum.mp4

# EP 02
cd ep02-ambiente-foundry
npm install
npx remotion render src/index.ts SolidityEp02 out/ep02-ambiente-foundry.mp4
```

## Autor

Josias Batista  
GitHub: https://github.com/josiasdev  
Canal: https://www.youtube.com/@josiasdevweb3.0
