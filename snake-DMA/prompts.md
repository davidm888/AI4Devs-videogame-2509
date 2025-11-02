# Prompt inicial para obtener tecnologia adecuada 
¿Cuál es el mejor framework/biblioteca para un juego de plataforma de navegador HTML5/CSS/Javascript [clon de Snake]?

# Prompt para crear la estructura inicial del proyecto
Eres un desarrollador de videojuegos experto. Tu tarea consiste en configurar la estructura de un clon ligero de Snake usando Phaser 3, un popular framework de juegos HTML5. No quiero escribir ni una sola línea de código, así que por favor, encárgate de la creación y configuración de todos los archivos necesarios.

Primero, crea la siguiente estructura de proyecto: snake-DMA/

│── index.html

│── main.js

│── assets/

│ │── images/

│ │── audio/

Ejecuta los comandos necesarios en Python para crear estos directorios y archivos.

Una vez creada la estructura, rellena los archivos index.html y main.js y verifica que Phaser se haya añadido correctamente.

# Prompt para crear la funcionalidad del juego 
Eres un desarrollador de videojuegos experto. Tu tarea consiste en continuar configurando el clon ligero de Snake usando Phaser 3. Ya hemos creado la estructura básica del proyecto y los archivos HTML y JavaScript iniciales están listos.
1. **Descripción general del juego:**
- El juego consiste en una serpiente que se mueve por una cuadrícula, controlada mediante las flechas del teclado. El objetivo es comer la comida que aparece aleatoriamente en la cuadrícula sin chocar con las paredes ni con el propio cuerpo de la serpiente.
- La serpiente crece en longitud cada vez que come y el juego se acelera ligeramente.
- El juego termina cuando la serpiente choca consigo misma o con los límites de la cuadrícula.

2. **Requisitos técnicos:**
- Garantizar la compatibilidad con los principales navegadores (Chrome, Firefox, Safari).

3. **Componentes del juego:**
- Un área de juego representada por una cuadrícula.
- Una serpiente que comienza con una longitud de 3.
- Comida que aparece en lugares aleatorios de la cuadrícula.
- Un contador de puntuación que muestra la cantidad de comida consumida.

4. **Funcionalidad:**
- Las teclas de flecha controlan la dirección de la serpiente.
- El juego se acelera gradualmente a medida que la serpiente come más comida.
- La puntuación se actualiza con cada pieza de comida que se come.
- Mostrar un mensaje de «Game Over» cuando termine el juego, junto con la puntuación final.

5. **Estilo:**
- Diseña el área de juego y los elementos de forma minimalista, pero distinguible. Usa colores contrastantes para la serpiente, la comida y el área de juego.
- Asegúrate de que el juego sea visualmente claro y se reproduzca bien en una variedad de tamaños de pantalla.

6. **Optimización y pruebas:**
- El código debe estar bien organizado y comentado para facilitar su lectura.

# Prompt de mejoras y correción de errores
Eres un desarrollador de videojuegos experto. Tu tarea consiste en  corregir algunos errores que encontre al momento de probar el juego:

1. la comida se desaparce sin que la cabeza de la serpiente pase por encima de ella
2. quiero que al terminar el juego salga un boton de reinicio
3. choque de la culebra antes del margen derecho  adjunto imagen 
