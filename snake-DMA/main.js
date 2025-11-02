/**
 * Clase Snake
 * Maneja el estado, el movimiento y la lógica del cuerpo de la serpiente.
 */
class Snake {
    constructor(scene) {
        this.scene = scene;
        this.size = 16; // Tamaño de la celda de la cuadrícula (16x16 píxeles)
        this.speed = 150; // Velocidad inicial en milisegundos (ms)
        this.head = null; // Sprite de la cabeza
        this.body = []; // Array de sprites para el cuerpo
        this.direction = new Phaser.Geom.Point(1, 0); // Dirección inicial: derecha (x=1, y=0)
        this.nextDirection = null; // Almacena la dirección presionada hasta el siguiente tick
        this.moveTime = 0; // Temporizador para el movimiento
        this.score = 0; // Puntuación inicial
        this.alive = true;
    }

    // Inicializa el cuerpo de la serpiente
    create() {
        const startX = 8 * this.size; // Posición inicial en la cuadrícula (ej. celda 8)
        const startY = 8 * this.size;
        
        // Crea la cabeza (color rojo contrastante)
        this.head = this.scene.add.rectangle(startX, startY, this.size, this.size, 0xFF0000).setOrigin(0);
        this.body.push(this.head);

        // Crea 2 segmentos de cuerpo iniciales (longitud 3 en total)
        for (let i = 1; i < 3; i++) {
            const bodySegment = this.scene.add.rectangle(
                startX - (i * this.size), // Posiciona detrás de la cabeza
                startY,
                this.size,
                this.size,
                0x00FF00 // Color verde para el cuerpo
            ).setOrigin(0);
            this.body.push(bodySegment);
        }
    }

    // Método principal de movimiento, llamado por el Game Loop
    update(time) {
        if (!this.alive) return;

        // Limita el movimiento a la frecuencia definida por 'this.speed' (ej: cada 150ms)
        if (time >= this.moveTime) {
            return this.move(time);
        }
    }

    // Lógica para cambiar la dirección (previene movimientos ilegales)
    setDirection(dir) {
        // Ignora el cambio si la dirección es opuesta a la actual (ej: ir derecha si ya vas izquierda)
        if (
            (dir.x === -this.direction.x && dir.x !== 0) || 
            (dir.y === -this.direction.y && dir.y !== 0)
        ) {
            return;
        }
        this.nextDirection = dir;
    }

    // Ejecuta un paso de movimiento en la cuadrícula
    move(time) {
        // 1. Aplica la dirección pendiente
        if (this.nextDirection) {
            this.direction = this.nextDirection;
            this.nextDirection = null;
        }

        // 2. Mueve todos los segmentos del cuerpo (cola sigue a cabeza)
        for (let i = this.body.length - 1; i > 0; i--) {
            this.body[i].x = this.body[i - 1].x;
            this.body[i].y = this.body[i - 1].y;
        }

        // 3. Mueve la cabeza
        this.head.x += this.direction.x * this.size;
        this.head.y += this.direction.y * this.size;
        
        // 4. Actualiza el temporizador para el siguiente movimiento
        this.moveTime = time + this.speed;

        // 5. Verifica colisiones
        this.checkCollision();
    }

    // Verifica colisiones con los límites y consigo misma (Lógica incompleta, base para la próxima iteración)
    checkCollision() {
        
        const gameWidth = 608;
        const gameHeight = 480; 
        const lastValidX = gameWidth - this.size; // 608 - 16 = 624
        const lastValidY = gameHeight - this.size; // 480 - 16 = 464

        // Lógica de colisión con las paredes 
        if (
            this.head.x < 0 ||                 // Límite Izquierdo
            this.head.x > lastValidX ||        // Límite Derecho (CORREGIDO: Colisiona al pasar 624)
            this.head.y < 0 ||                 // Límite Superior
            this.head.y > lastValidY           // Límite Inferior (CORREGIDO si tienes un tablero 480)
        ) {
            this.gameOver();
            return;
        }

        // Lógica de colisión con el propio cuerpo
        for (let i = 4; i < this.body.length; i++) {
            if (this.head.x === this.body[i].x && this.head.y === this.body[i].y) {
                this.gameOver();
                return;
            }
        }
    }
    
    // Incrementa el tamaño del cuerpo (Lógica incompleta, se usará en `MainScene`)
    grow() {
        const tail = this.body[this.body.length - 1];
        const newSegment = this.scene.add.rectangle(tail.x, tail.y, this.size, this.size, 0x00FF00).setOrigin(0);
        this.body.push(newSegment);
        
        this.score += 1; // Incrementa la puntuación
        // Acelera ligeramente el juego (disminuye el tiempo entre movimientos)
        this.speed = Math.max(50, this.speed - 3); 
    }

    gameOver() {
        this.alive = false;
        // La escena principal manejará el mensaje de Game Over
        this.scene.events.emit('gameover', this.score); 
    }
}

/**
 * MainScene
 * Configuración de la escena principal y la lógica del juego.
 */
class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainScene' });
        this.gridSize = 16; // El mismo tamaño de celda usado en la clase Snake
        this.snake = null;
        this.food = null;
        this.scoreText = null;
        this.gameOverText = null;
        this.cursors = null;
    }

    preload() {
        // No se requieren assets de imagen, usaremos gráficos de Phaser.
        console.log("Phaser: Precarga de assets completada.");
    }

    create() {
        // --- 1. Inicialización de la Serpiente y Comida ---
        this.snake = new Snake(this);
        this.snake.create();
        this.placeFood();

        // --- 2. Interfaz y Puntuación ---
        this.scoreText = this.add.text(16, 16, `Puntuación: 0`, { 
            fontSize: '32px', 
            fill: '#FFF' 
        });
        
        // Configuración inicial del texto Game Over (invisible al inicio)
        this.gameOverText = this.add.text(
            this.sys.game.config.width / 2, 
            this.sys.game.config.height / 2, 
            'GAME OVER\nPuntuación Final: 0', 
            { 
                fontSize: '48px', 
                fill: '#FF0000', 
                align: 'center' 
            }
        ).setOrigin(0.5).setVisible(false);

         // --- 4. Botón de Reinicio ---
         this.restartButton = this.add.text(
            this.sys.game.config.width / 2, 
            (480 / 2) + 120, // Posicionado debajo del texto de Game Over
            'Reiniciar Juego', 
            { 
                fontSize: '32px', 
                fill: '#00FF00', 
                backgroundColor: '#555'
            }
        )
        .setOrigin(0.5)
        .setPadding(10) // Añade relleno para que parezca un botón
        .setInteractive() // Habilita la detección de clics
        .setVisible(false);

        // Escucha el evento de Game Over emitido por la clase Snake
        this.events.on('gameover', this.handleGameOver, this);

        // --- 3. Entrada de Teclado ---
        this.cursors = this.input.keyboard.createCursorKeys();

        // Dentro de MainScene.create(), después de crear this.gameOverText:

        // Dentro de MainScene.create():

        // Manejador del clic del botón
        this.restartButton.on('pointerdown', () => {
            // Detiene el juego actual y reinicia la escena completamente
            this.scene.start('MainScene'); 
        });

        // Cambia el estilo al pasar el ratón para dar feedback visual
        this.restartButton.on('pointerover', () => this.restartButton.setStyle({ fill: '#FFFF00' }));
        this.restartButton.on('pointerout', () => this.restartButton.setStyle({ fill: '#00FF00' }));

        // --- 5. Comprobación inicial de funcionamiento ---
        console.log("Phaser: Escena MainScene creada y lista para jugar.");
    }

    // Coloca la comida en una posición aleatoria de la cuadrícula
    placeFood() {
        // Elimina la comida anterior si existe
        if (this.food) {
            this.food.destroy();
        }

        let newFoodPosition;
        let validPosition = false;

        // Lazo para asegurar que la comida no aparezca sobre la serpiente
        while (!validPosition) {
            // Calcula las coordenadas de cuadrícula (número de celdas)
            const gridCols = this.sys.game.config.width / this.gridSize;
            const gridRows = this.sys.game.config.height / this.gridSize;

            const x = Phaser.Math.RND.between(0, gridCols - 1) * this.gridSize;
            const y = Phaser.Math.RND.between(0, gridRows - 1) * this.gridSize;
            
            newFoodPosition = new Phaser.Geom.Point(x, y);

            // Verifica si la posición choca con el cuerpo de la serpiente
            validPosition = true;
            for (const segment of this.snake.body) {
                if (segment.x === newFoodPosition.x && segment.y === newFoodPosition.y) {
                    validPosition = false;
                    break;
                }
            }
        }
        
        // Crea el sprite de la comida (círculo amarillo para contraste)
        this.food = this.add.circle(newFoodPosition.x + this.gridSize / 2, newFoodPosition.y + this.gridSize / 2, this.gridSize / 2, 0xFFFF00).setOrigin(0.5);
    }
    
    // Lógica para verificar si la serpiente come
    eatFood() {
        // La cabeza de la serpiente está alineada a la cuadrícula (x, y son esquinas)
        const headX = this.snake.head.x;
        const headY = this.snake.head.y;
        
        // La comida (que es un círculo) probablemente se creó con el origen en el centro (0.5), 
        // por lo que debemos calcular la posición de su esquina superior izquierda para compararla con la cuadrícula.
        const foodX = this.food.x - (this.gridSize / 2);
        const foodY = this.food.y - (this.gridSize / 2);
        
        // **LA VERIFICACIÓN DE COLISIÓN SIMPLE Y CORRECTA**
        // Comprueba si la cabeza de la serpiente está exactamente en la misma celda de la cuadrícula que la comida.
        if (headX === foodX && headY === foodY) {
            this.snake.grow();
            this.scoreText.setText(`Puntuación: ${this.snake.score}`);
            this.placeFood(); // Coloca nueva comida
        }
    }
    
    // Maneja el fin del juego
    // Dentro de MainScene:
    handleGameOver(finalScore) {
        
        // Muestra el mensaje de Game Over
        this.gameOverText.setText(`GAME OVER\nPuntuación Final: ${finalScore}`).setVisible(true);
        
        // Muestra el botón de Reinicio
        this.restartButton.setVisible(true); 
    }

    update(time, delta) {
        if (!this.snake.alive) return;

        // --- 1. Manejo de Entrada ---
        if (this.cursors.left.isDown) {
            this.snake.setDirection(new Phaser.Geom.Point(-1, 0));
        } else if (this.cursors.right.isDown) {
            this.snake.setDirection(new Phaser.Geom.Point(1, 0));
        } else if (this.cursors.up.isDown) {
            this.snake.setDirection(new Phaser.Geom.Point(0, -1));
        } else if (this.cursors.down.isDown) {
            this.snake.setDirection(new Phaser.Geom.Point(0, 1));
        }
        
        // --- 2. Actualización de la Serpiente ---
        this.snake.update(time);

        // --- 3. Lógica de Juego (Desacoplada del movimiento) ---
        // Solo verificamos si come si la serpiente se movió
        if (time >= this.snake.moveTime - this.snake.speed) {
             this.eatFood();
        }
    }
    
}


// 3. Configuración Principal de Phaser (Mantiene la configuración inicial)
const config = {
    type: Phaser.AUTO,
    width: 608, // Dimensión fácil de dividir por 16 (600/16 = 37.5, no ideal) -> Usaremos 608x480
    height: 480, // Dimensión fácil de dividir por 16 (480/16 = 30)
    parent: 'game-container',
    scene: [MainScene],
    // Aseguramos que la gravedad sea 0, ya que no es un juego de plataforma
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 } 
        }
    }
};

// **AJUSTE RECOMENDADO:** Cambiamos las dimensiones a múltiplos de 16
config.width = 608; 
config.height = 480;


// 3. Inicialización del Juego
const game = new Phaser.Game(config);