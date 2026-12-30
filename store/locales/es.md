# es

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Resalta un precio, haz clic derecho y ve la conversión en una tarjeta pequeña. Define tus monedas una vez.

## Description

¿Reservas un hotel en dólares canadienses, un billete de tren en euros o un vuelo en yenes? Resalta el precio, haz clic derecho y velo en tu propia moneda en una tarjeta pequeña junto a tu selección.

Sin recargar la página. Sin cambiar la moneda del sitio y perder tu sitio en el proceso de reserva. Sin abrir una pestaña de conversor y volver a teclear el número.

Cómo funciona:

- Resalta cualquier precio y haz clic derecho. La primera opción del menú convierte en un clic a tu moneda de destino predeterminada, detectando la moneda del precio cuando la indica.
- Los submenús ofrecen otras monedas en ambas direcciones, y la tarjeta tiene desplegables con la lista completa, así que cambiar de moneda nunca exige un segundo clic derecho.
- Define una vez tus monedas predeterminadas de origen y destino, en la ventana de la barra de herramientas o desde la tarjeta. Controlan el menú y el atajo de teclado Ctrl+Shift+Y (puedes cambiarlo en Ajustes).
- Si el precio indica su moneda, como C$450 o €525, se usa automáticamente. Un $450 sin más usa tu moneda predeterminada, porque en un sitio canadiense significa dólares canadienses.
- Resaltar solo el número también funciona: un símbolo de moneda que toca la selección, aunque haya espacios de por medio, se detecta y el resaltado se amplía para incluirlo.
- Resalta un bloque de precio completo, como «$120 por noche, $840 en total», y se convierte cada cifra.
- Copia el resultado o intercambia el par sin salir de la página.

Los tipos son tipos de referencia diarios de bancos centrales a través de Frankfurter (frankfurter.dev), mostrados con su fecha en cada tarjeta. Son ideales para comparar precios mientras reservas. El tipo de tu emisor de tarjeta diferirá un poco.

Privacidad ante todo: el importe que resaltas se convierte en tu propio ordenador y nunca se envía a ningún sitio. No hay cuenta, ni analítica, ni recogida de datos. La extensión no pide acceso permanente a los sitios; solo puede dibujar su tarjeta en una página cuando la invocas allí.

- La ventana de la barra de herramientas también convierte una cantidad que escribas y la rellena desde tu selección actual si la hay. Ajustes muestra el atajo asignado por Chrome, y Cambiar atajo permite editarlo o borrarlo.

- Admite 30 monedas y lee formatos numéricos norteamericanos y europeos. La interfaz está en 54 idiomas, incluidos árabe, persa y hebreo de derecha a izquierda, y sigue el modo claro u oscuro. Funciona en iframes; en páginas donde las extensiones no pueden dibujar, la conversión se abre en una ventana pequeña.

- Las tasas se guardan en caché 20 horas. Si la actualización falla, se usa la última tabla guardada y la tarjeta indica que está desactualizada. En Ajustes puedes definir un servidor de tasas personalizado opcional, con Frankfurter como respaldo. Copiar diagnósticos en la ventana ayuda en informes de errores y no contiene texto seleccionado ni cantidades.

Gratis y de código abierto con licencia MIT. El código fuente completo está en GitHub en https://github.com/dairong/highlight-currency-converter, donde puedes leer exactamente qué hace la extensión, informar de un problema o sugerir una mejora.

Una nota sobre la advertencia de instalación de Chrome: si usas la protección mejorada, Chrome puede decir que Enhanced Safe Browsing no confía en esta extensión. Es el aviso habitual de Google para un desarrollador nuevo de Chrome Web Store, y Google dice que la confianza suele tardar unos meses en establecerse. No es una detección de malware ni de políticas.
