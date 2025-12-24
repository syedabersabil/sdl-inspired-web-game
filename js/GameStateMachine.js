// Finite State Machine for managing game states
class GameStateMachine {
    constructor() {
        this.gameStates = [];
    }

    // Push new state without removing current
    pushState(state) {
        if (state.onEnter()) {
            this.gameStates.push(state);
        }
    }

    // Change state (remove current, add new)
    changeState(state) {
        if (this.gameStates.length > 0) {
            if (this.gameStates[this.gameStates.length - 1].onExit()) {
                this.gameStates.pop();
            }
        }

        if (state.onEnter()) {
            this.gameStates.push(state);
        }
    }

    // Remove current state
    popState() {
        if (this.gameStates.length > 0) {
            if (this.gameStates[this.gameStates.length - 1].onExit()) {
                this.gameStates.pop();
            }
        }

        // Resume previous state
        if (this.gameStates.length > 0) {
            this.gameStates[this.gameStates.length - 1].onEnter();
        }
    }

    // Update current state
    update() {
        if (this.gameStates.length > 0) {
            this.gameStates[this.gameStates.length - 1].update();
        }
    }

    // Render current state
    render(ctx) {
        if (this.gameStates.length > 0) {
            this.gameStates[this.gameStates.length - 1].render(ctx);
        }
    }
}