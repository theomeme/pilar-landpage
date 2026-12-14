# Pilar · Landing page

Página de apresentação e lista de espera do **Pilar**, um gerenciador de estoque para quem anuncia a mesma peça no Mercado Livre, na Amazon e no Enjoei.

[Ver página publicada](https://a3-kickoff-landpage.pages.dev/) · [Conhecer o aplicativo](https://github.com/theomeme/pilar-app) · [Configurar a lista de espera](docs/lista-de-espera.md)

[![Página do Pilar com o título “Três canais. Um só estoque.” e o formulário de acesso antecipado](docs/pilar.jpg)](https://a3-kickoff-landpage.pages.dev/)

## O que a página demonstra

A primeira visita usa o tema claro, independentemente do tema do sistema. O botão no cabeçalho salva a escolha do visitante no próprio navegador.

Em **Como funciona**, selecione **Simular venda** para ver a última unidade de uma jaqueta sair no Mercado Livre. O saldo passa de um para zero e os anúncios da Amazon e do Enjoei aparecem como pausados. Selecione **Reiniciar simulação** para voltar ao estado inicial.

A simulação roda no navegador e usa dados fictícios, assim como a prévia do painel financeiro. As integrações automáticas estão em desenvolvimento no [aplicativo](https://github.com/theomeme/pilar-app). Os preços e limites apresentados são provisórios.

## Executar localmente

O site usa HTML, CSS e JavaScript, sem dependências de execução ou etapa de compilação. Abra [index.html](index.html) no navegador ou inicie um servidor local com Python 3.

```sh
git clone https://github.com/theomeme/pilar-landpage.git
cd pilar-landpage
python3 -m http.server 8000 --bind 127.0.0.1
```

Acesse [localhost:8000](http://localhost:8000).

> [!IMPORTANT]
> Os formulários de inscrição usam a planilha real mesmo em uma prévia local. Para testar sem gravar dados, defina `LISTA_DE_ESPERA_URL` como `''` em [app.js](app.js) e recarregue a página. Restaure o endereço antes de enviar as alterações.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Conteúdo, navegação, demonstração e formulários |
| [styles.css](styles.css) | Layout responsivo, tipografia, temas claro e escuro e preferências de movimento |
| [app.js](app.js) | Menu, tema, simulação de venda e envio dos cadastros |
| [assets/](assets/) | Ilustração do arco, marca, fontes locais e licenças |
| [apps-script/lista-de-espera.gs](apps-script/lista-de-espera.gs) | Validação e registro das inscrições no Google Sheets |

## Lista de espera

Os dois formulários enviam o e-mail, a origem (`topo` ou `final`) e a URL da página ao Google Apps Script. O script evita duplicatas e adiciona a data de inscrição à aba **Inscritos**.

O navegador envia a requisição em modo `no-cors`. A mensagem de envio indica que a requisição terminou. Para confirmar a gravação, consulte a planilha. O [guia de configuração](docs/lista-de-espera.md) explica como instalar e atualizar o script.

## Publicação

O Cloudflare Pages publica a [versão de produção](https://a3-kickoff-landpage.pages.dev/) após o merge na branch `master`. Alterações no Apps Script exigem uma implantação separada no Google.

Antes de abrir um PR, confira o menu no celular, a troca de tema, a simulação de venda e os dois formulários em modo de demonstração.

## Licença

Consulte [LICENSE.txt](LICENSE.txt). As fontes [IBM Plex Sans](assets/fonts/ibm-plex-sans-LICENSE.txt), [IBM Plex Mono](assets/fonts/ibm-plex-mono-LICENSE.txt), [Newsreader](assets/fonts/newsreader-LICENSE.txt) e os [ícones Lucide](assets/lucide-LICENSE.txt) têm licenças próprias.
