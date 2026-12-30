# pt_PT

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Destaque um preço, clique com o botão direito e veja a conversão num cartão pequeno. Defina as suas moedas predefinidas uma vez.

## Description

A reservar um hotel em dólares canadianos, um bilhete de comboio em euros ou um voo em ienes? Destaque o preço, clique com o botão direito e veja-o na sua própria moeda num cartão pequeno ao lado da seleção.

Sem recarregar a página. Sem trocar a moeda do site e perder o seu lugar no fluxo de reserva. Sem abrir um separador de conversor e escrever o número outra vez.

Como funciona:

- Destaque qualquer preço e clique com o botão direito. O primeiro item do menu converte para a sua moeda de destino predefinida num clique, detetando a moeda do preço quando ele a indica.
- Os submenus oferecem outras moedas nas duas direções, e o próprio cartão tem listas pendentes com a lista completa, por isso trocar de moeda nunca exige um segundo clique direito.
- Defina uma vez as suas moedas predefinidas de origem e destino, na janela da barra de ferramentas ou a partir do cartão. Elas comandam o menu e o atalho de teclado Ctrl+Shift+Y.
- Se o preço indica a moeda, como C$450 ou €525, ela é usada automaticamente. Um $450 sozinho usa a sua moeda predefinida, porque num site canadiano significa dólares canadianos.
- Destacar só o número também funciona: um marcador de moeda encostado à seleção, com espaços permitidos, é detetado e o destaque expande-se para o incluir.
- Destaque um bloco de preço inteiro, como "$120 por noite, $840 no total", e cada valor é convertido.
- Copie o resultado ou troque o par sem sair da página.

As taxas são taxas de referência diárias de bancos centrais via Frankfurter (frankfurter.dev), mostradas com a data em cada cartão. São ideais para comparar preços enquanto reserva. A taxa do emissor do seu cartão vai diferir um pouco.

Privacidade em primeiro lugar: o valor destacado é convertido no seu próprio computador e nunca é enviado para lado nenhum. Não há conta, nem análise, nem recolha de dados. A extensão não pede acesso permanente a sites; só pode desenhar o seu cartão numa página quando a invoca aí.

Gratuita e de código aberto sob a licença MIT. O código-fonte completo está no GitHub em https://github.com/dairong/highlight-currency-converter, onde pode ler exatamente o que a extensão faz, relatar um problema ou sugerir uma melhoria.
