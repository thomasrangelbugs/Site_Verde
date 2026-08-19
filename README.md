# J30 Eventos Esportivos

Site multipágina para divulgação de campeonatos e eventos, com inscrições, fotos, documentos, sumário editável e páginas administrativas demonstrativas.

## Estado do projeto

Aplicação web estática executada no navegador. O repositório não define etapa de instalação nem de compilação, salvo quando indicado abaixo.

## Funcionalidades

- Home com carrossel
- Campeonatos e inscrições
- Galeria de fotos
- Documento/súmula editável e impressão
- Páginas institucionais
- Menu móvel

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Estrutura principal

- `index.html — início`
- `campeonatos.html, inscricoes.html e fotos.html — conteúdo`
- `documentos.html — súmula`
- `administracao.html — interface demonstrativa`
- `scripts/app.js — navegação e carrossel`
- `scripts/documentos.js — edição e impressão`
- `style/ e img/ — apresentação`

## Executar localmente

Não há dependências de pacote nem comando de build registrado para este projeto. Abra `index.html` em um navegador moderno.

## Como usar

- Navegue pelo menu.
- Na página de documentos, edite campos e use a impressão do navegador.
- Teste o menu móvel e o carrossel.

## Testes

Não foi identificado script de teste automatizado. Valide manualmente os fluxos descritos em **Como usar**, em desktop e em viewport móvel.

## Publicação

O projeto não contém configuração de deploy. Sirva os arquivos estáticos preservando a estrutura de pastas e usando o arquivo de entrada indicado acima.

## Limitações e segurança

- Não existe backend, banco de dados ou autenticação real.
- Formulários de inscrição/administração não constituem fluxo seguro de produção.
- A edição da súmula ocorre apenas na página atual, salvo comportamento explícito do navegador.


## Requisitos

- Navegador moderno (Chrome, Edge, Firefox ou Safari atualizado)
- Conexão com a internet apenas para recursos externos integrados, quando aplicável
## Repositório

[thomasrangelbugs/j30-eventos-website](https://github.com/thomasrangelbugs/j30-eventos-website)

## Autor

**Thomas Rangel Bugs** — [github.com/thomasrangelbugs](https://github.com/thomasrangelbugs)
