// Abstract base class for game states
class GameState {
    constructor() {
        this.gameObjects = [];
    }

    update() {
        // To be overridden
    }

    render(ctx) {
        // To be overridden
    }

    onEnter() {
        // To be overridden
        return true;
    }

    onExit() {
        // Cleanup
        for (let obj of this.gameObjects) {
            obj.clean();
        }
        this.gameObjects = [];
        return true;
    }

    getStateID() {
        return 'BaseState';
    }
}