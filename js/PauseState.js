// Pause State
class PauseState extends GameState {
    constructor() {
        super();
    }

    onEnter() {
        // Resume button
        const resumeButton = TheGameObjectFactory.create('MenuButton');
        resumeButton.load(new LoaderParams(300, 250, 200, 60, 'resumeButton', 1, () => {
            TheGame.getStateMachine().popState();
        }));
        resumeButton.setText('RESUME');
        this.gameObjects.push(resumeButton);

        // Main menu button
        const menuButton = TheGameObjectFactory.create('MenuButton');
        menuButton.load(new LoaderParams(300, 350, 200, 60, 'menuButton', 1, () => {
            TheGame.getStateMachine().changeState(new MenuState());
        }));
        menuButton.setText('MAIN MENU');
        this.gameObjects.push(menuButton);

        return true;
    }

    update() {
        // Resume with ESC
        if (TheInputHandler.isKeyDown('Escape')) {
            TheGame.getStateMachine().popState();
            return;
        }

        for (let obj of this.gameObjects) {
            obj.update();
        }
    }

    render(ctx) {
        // Semi-transparent overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, 800, 600);

        // Pause title
        ctx.save();
        ctx.fillStyle = '#ffff00';
        ctx.font = 'bold 72px Arial';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#ffff00';
        ctx.fillText('PAUSED', 400, 150);
        ctx.restore();

        // Buttons
        for (let obj of this.gameObjects) {
            obj.draw(ctx);
        }
    }

    getStateID() {
        return 'PAUSE';
    }
}