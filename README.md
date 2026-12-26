# Pilar · Site

Site de apresentação do **Pilar**, um gerenciador de estoque para quem anuncia a mesma peça no Mercado Livre, na Amazon e no Enjoei. Tem página inicial, Produto, Preços e Recursos, e leva ao login do aplicativo.

[Ver página publicada](https://a3-kickoff-landpage.pages.dev/) · [Conhecer o aplicativo](https://github.com/theomeme/pilar-app) · [Configurar a lista de espera](docs/lista-de-espera.md)

[![Página inicial do Pilar com o menu Produto, Preços e Recursos, os botões Entrar e Testar grátis e a ilustração do arco romano](docs/pilar.jpg)](https://a3-kickoff-landpage.pages.dev/)

## O que o site demonstra

A primeira visita usa o tema claro, independentemente do tema do sistema. O botão no cabeçalho salva a escolha do visitante no próprio navegador.

Na página inicial, role a seção **Acompanhe a venda de uma jaqueta**. A última unidade sai no Mercado Livre, o estoque passa de um para zero e os anúncios da Amazon e do Enjoei são pausados. Rolar para cima desfaz a venda. Com a redução de movimento ligada no sistema, sem JavaScript ou em telas baixas demais, a cena aparece parada, com a venda já feita.

A cena usa dados fictícios, assim como as telas do aplicativo e a prévia dos repasses. A baixa e a pausa automáticas estão em desenvolvimento no [aplicativo](https://github.com/theomeme/pilar-app). Os preços e limites apresentados são provisórios.

**Entrar** e **Testar grátis** abrem o [login do aplicativo](https://pilar-app.vercel.app/login), que serve para quem já tem conta e para quem está chegando.

## Executar localmente

O site usa HTML, CSS e JavaScript, sem dependências de execução ou etapa de compilação. Abra [index.html](index.html) no navegador ou inicie um servidor local com Python 3.

```sh
git clone https://github.com/theomeme/pilar-landpage.git
cd pilar-landpage
python3 -m http.server 8000 --bind 127.0.0.1
```

Acesse [localhost:8000](http://localhost:8000).

> [!IMPORTANT]
> O formulário de inscrição usa a planilha real mesmo em uma prévia local. Para testar sem gravar dados, defina `LISTA_DE_ESPERA_URL` como `''` em [app.js](app.js) e recarregue a página. Restaure o endereço antes de enviar as alterações.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Página inicial: apresentação, venda da jaqueta, lista de espera e dúvidas |
| [produto.html](produto.html) | O que o Pilar já faz e o que está em desenvolvimento |
| [precos.html](precos.html) | Preços previstos e dúvidas de cobrança |
| [recursos.html](recursos.html) | Primeiros passos e dúvidas frequentes |
| [styles.css](styles.css) | Layout responsivo, tipografia, temas claro e escuro e preferências de movimento |
| [app.js](app.js) | Menu, tema, cena guiada pela rolagem e envio dos cadastros |
| [assets/](assets/) | Ilustração do arco, telas do aplicativo, marca, fontes locais e licenças |
| [apps-script/lista-de-espera.gs](apps-script/lista-de-espera.gs) | Validação e registro das inscrições no Google Sheets |

O cabeçalho, o rodapé e o script do tema se repetem nas quatro páginas. Ao mudar um deles, mude em todas. O script do tema precisa ficar idêntico: a política de segurança em [_headers](_headers) só libera aquele conteúdo, pelo hash.

## Lista de espera

O formulário da página inicial avisa quando a pausa automática chegar. Ele envia o e-mail, a origem (`pausa-automatica`) e a URL da página ao Google Apps Script. O script evita duplicatas e adiciona a data de inscrição à aba **Inscritos**.

O navegador envia a requisição em modo `no-cors`. A mensagem de envio indica que a requisição terminou. Para confirmar a gravação, consulte a planilha. O [guia de configuração](docs/lista-de-espera.md) explica como instalar e atualizar o script.

## Publicação

O Cloudflare Pages publica a [versão de produção](https://a3-kickoff-landpage.pages.dev/) após o merge na branch `master`. Alterações no Apps Script exigem uma implantação separada no Google.

Antes de abrir um PR, confira o menu no computador e no celular, a troca de tema, a venda da jaqueta (com e sem redução de movimento) e o formulário em modo de demonstração.

## Licença

Consulte [LICENSE.txt](LICENSE.txt). As fontes [IBM Plex Sans](assets/fonts/ibm-plex-sans-LICENSE.txt), [IBM Plex Mono](assets/fonts/ibm-plex-mono-LICENSE.txt), [Newsreader](assets/fonts/newsreader-LICENSE.txt) e os [ícones Lucide](assets/lucide-LICENSE.txt) têm licenças próprias.
