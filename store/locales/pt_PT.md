# pt_PT

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Destaque um preço, clique com o botão direito e veja a conversão num cartão pequeno. Defina as suas moedas predefinidas uma vez.

## Description

A reservar um hotel em dólares canadianos, um bilhete de comboio em euros ou um voo em ienes? Destaque o preço, clique com o botão direito e veja-o na sua própria moeda num cartão pequeno ao lado da seleção.

Sem recarregar a página. Sem trocar a moeda do site e perder o seu lugar no fluxo de reserva. Sem abrir um separador de conversor e escrever o número outra vez.

Como funciona:

- Destaque qualquer preço e clique com o botão direito. O primeiro item do menu converte para a sua moeda de destino predefinida num clique, detetando a moeda do preço quando ele a indica.
- Os submenus oferecem outras moedas nas duas direções, e o próprio cartão tem listas pendentes com a lista completa, por isso trocar de moeda nunca exige um segundo clique direito.
- Defina uma vez as suas moedas predefinidas de origem e destino, na janela da barra de ferramentas ou a partir do cartão. Elas comandam o menu e o atalho de teclado Ctrl+Shift+Y (pode ser alterado nas Definições).
- Se o preço indica a moeda, como C$450 ou €525, ela é usada automaticamente. Um $450 sozinho usa a sua moeda predefinida, porque num site canadiano significa dólares canadianos.
- Destacar só o número também funciona: um marcador de moeda encostado à seleção, com espaços permitidos, é detetado e o destaque expande-se para o incluir.
- Destaque um bloco de preço inteiro, como "$120 por noite, $840 no total", e cada valor é convertido.
- Copie o resultado ou troque o par sem sair da página.

As taxas são taxas de referência diárias de bancos centrais via Frankfurter (frankfurter.dev), mostradas com a data em cada cartão. São ideais para comparar preços enquanto reserva. A taxa do emissor do seu cartão vai diferir um pouco.

Privacidade em primeiro lugar: o valor destacado é convertido no seu próprio computador e nunca é enviado para lado nenhum. Não há conta, nem análise, nem recolha de dados. A extensão não pede acesso permanente a sites; só pode desenhar o seu cartão numa página quando a invoca aí.

- O pop-up da barra de ferramentas também converte um valor digitado e preenche-o a partir da seleção atual, se houver. As Definições mostram o atalho atribuído pelo Chrome, e Alterar atalho permite editá-lo ou apagá-lo.

- Suporta 30 moedas e lê formatos numéricos norte-americanos e europeus. A interface está em 54 idiomas, incluindo árabe, persa e hebraico da direita para a esquerda, e segue o modo claro ou escuro. Funciona em iframes; em páginas onde as extensões não podem desenhar, a conversão abre numa pequena janela.

- As taxas ficam em cache por 20 horas. Se a atualização falhar, usa-se a última tabela guardada e o cartão indica que está desatualizada. Nas Definições pode definir um servidor de taxas personalizado opcional, com o Frankfurter como alternativa. Copiar diagnósticos no pop-up ajuda em relatórios de erros e não contém texto selecionado nem valores.

Gratuita e de código aberto sob a licença MIT. O código-fonte completo está no GitHub em https://github.com/dairong/highlight-currency-converter, onde pode ler exatamente o que a extensão faz, relatar um problema ou sugerir uma melhoria.

Uma nota sobre o aviso de instalação do Chrome: se utilizar a proteção melhorada, o Chrome pode dizer que esta extensão não é considerada fidedigna pelo Enhanced Safe Browsing. É o aviso habitual da Google para um novo programador da Chrome Web Store e a Google afirma que a confiança demora geralmente alguns meses a estabelecer-se. Não se trata de uma deteção de malware nem de uma conclusão sobre políticas.
