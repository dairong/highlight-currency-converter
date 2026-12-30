# pt_BR

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Destaque um preço, clique com o botão direito e veja a conversão em um cartão pequeno. Defina suas moedas padrão uma vez.

## Description

Reservando um hotel em dólares canadenses, uma passagem de trem em euros ou um voo em ienes? Destaque o preço, clique com o botão direito e veja na sua própria moeda em um cartão pequeno ao lado da seleção.

Sem recarregar a página. Sem trocar a moeda do site e perder seu lugar no fluxo de reserva. Sem abrir uma guia de conversor e digitar o número de novo.

Como funciona:

- Destaque qualquer preço e clique com o botão direito. O primeiro item do menu converte para sua moeda de destino padrão em um clique, detectando a moeda do preço quando ele a indica.
- Submenus oferecem outras moedas nas duas direções, e o próprio cartão tem listas suspensas com a lista completa, então trocar de moeda nunca exige um segundo clique direito.
- Defina uma vez suas moedas padrão de origem e destino, na janela da barra de ferramentas ou pelo cartão. Elas comandam o menu e o atalho de teclado Ctrl+Shift+Y.
- Se o preço indica a moeda, como C$450 ou €525, ela é usada automaticamente. Um $450 sozinho usa seu padrão, porque em um site canadense significa dólares canadenses.
- Destacar só o número também funciona: um marcador de moeda encostado na seleção, com espaços permitidos, é detectado e o destaque se expande para incluí-lo.
- Destaque um bloco de preço inteiro, como "$120 por noite, $840 no total", e cada valor é convertido.
- Copie o resultado ou troque o par sem sair da página.

As taxas são taxas de referência diárias de bancos centrais via Frankfurter (frankfurter.dev), mostradas com a data em cada cartão. São ideais para comparar preços enquanto você reserva. A taxa do emissor do seu cartão vai diferir um pouco.

Privacidade em primeiro lugar: o valor destacado é convertido no seu próprio computador e nunca é enviado para lugar nenhum. Não há conta, nem análise, nem coleta de dados. A extensão não pede acesso permanente a sites; ela só pode desenhar seu cartão em uma página quando você a invoca ali.

Grátis e de código aberto sob a licença MIT. O código-fonte completo está no GitHub em https://github.com/dairong/highlight-currency-converter, onde você pode ler exatamente o que a extensão faz, relatar um problema ou sugerir uma melhoria.
