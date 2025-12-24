// Singleton Input Handler for keyboard and mouse
class InputHandler {
    constructor() {
        if (InputHandler.instance) {
            return InputHandler.instance;
        }
        
        this.keys = {};
        this.mousePosition = new Vector2D();
        this.mouseButtons = [false, false, false];
        this.canvas = null;
        
        InputHandler.instance = this;
        this.initializeListeners();
    }

    static getInstance() {
        if (!InputHandler.instance) {
            InputHandler.instance = new InputHandler();
        }
        return InputHandler.instance;
    }

    setCanvas(canvas) {
        this.canvas = canvas;
    }

    initializeListeners() {
        // Keyboard
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Mouse
        window.addEventListener('mousemove', (e) => {
            if (this.canvas) {
                const rect = this.canvas.getBoundingClientRect();
                this.mousePosition.x = e.clientX - rect.left;
                this.mousePosition.y = e.clientY - rect.top;
            }
        });

        window.addEventListener('mousedown', (e) => {
            this.mouseButtons[e.button] = true;
        });

        window.addEventListener('mouseup', (e) => {
            this.mouseButtons[e.button] = false;
        });
    }

    isKeyDown(keyCode) {
        return this.keys[keyCode] || false;
    }

    getMousePosition() {
        return this.mousePosition.clone();
    }

    isMouseButtonDown(button = 0) {
        return this.mouseButtons[button] || false;
    }

    reset() {
        this.mouseButtons = [false, false, false];
    }
}

const TheInputHandler = InputHandler.getInstance();