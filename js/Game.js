// Main Game class - Singleton
class Game {
    constructor() {
        if (Game.instance) {
            return Game.instance;
        }

        this.canvas = null;
        this.ctx = null;
        this.running = false;
        this.stateMachine = new GameStateMachine();
        this.lastFrameTime = 0;
        this.fps = 60;
        this.frameDelay = 1000 / this.fps;
        this.frameCount = 0;
        this.actualFPS = 60;

        Game.instance = this;
    }

    static getInstance() {
        if (!Game.instance) {
            Game.instance = new Game();
        }
        return Game.instance;
    }

    init(title, width, height) {
        // Setup canvas
        this.canvas = document.getElementById('gameCanvas');
        if (!this.canvas) {
            console.error('Canvas not found!');
            return false;
        }

        this.canvas.width = width;
        this.canvas.height = height;
        this.ctx = this.canvas.getContext('2d');

        // Initialize input handler
        TheInputHandler.setCanvas(this.canvas);

        // Start with menu state
        this.stateMachine.changeState(new MenuState());

        this.running = true;
        console.log('Game initialized successfully!');
        return true;
    }

    handleEvents() {
        // Events handled by InputHandler
    }

    update() {
        this.stateMachine.update();
    }

    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Render current state
        this.stateMachine.render(this.ctx);

        // Update debug info
        this.updateDebugInfo();
    }

    updateDebugInfo() {
        this.frameCount++;
        const debugPanel = document.getElementById('debugInfo');
        if (debugPanel) {
            const currentState = this.stateMachine.gameStates.length > 0 ?
                this.stateMachine.gameStates[this.stateMachine.gameStates.length - 1].getStateID() : 'NONE';
            debugPanel.textContent = `FPS: ${Math.round(this.actualFPS)} | State: ${currentState}`;
        }
    }

    clean() {
        console.log('Cleaning up game...');
        this.running = false;
    }

    quit() {
        this.clean();
    }

    getStateMachine() {
        return this.stateMachine;
    }

    getRenderer() {
        return this.ctx;
    }
}

// Global game instance
const TheGame = Game.getInstance();