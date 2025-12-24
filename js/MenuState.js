// Main Menu State
class MenuState extends GameState {
    constructor() {
        super();
    }

    onEnter() {
        // Create menu buttons
        const playButton = TheGameObjectFactory.create('MenuButton');
        playButton.load(new LoaderParams(300, 250, 200, 60, 'playButton', 1, () => {
            TheGame.getStateMachine().changeState(new PlayState());
        }));
        playButton.setText('PLAY GAME');
        this.gameObjects.push(playButton);

        const exitButton = TheGameObjectFactory.create('MenuButton');
        exitButton.load(new LoaderParams(300, 350, 200, 60, 'exitButton', 1, () => {
            console.log('Exit game');
        }));
        exitButton.setText('EXIT');
        this.gameObjects.push(exitButton);

        return true;
    }

    update() {
        for (let obj of this.gameObjects) {
            obj.update();
        }
    }

    render(ctx) {
        // Background
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 800, 600);

        // Stars
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 100; i++) {
            const x = (i * 73) % 800;
            const y = (i * 131) % 600;
            ctx.fillRect(x, y, 2, 2);
        }

        // Title
        ctx.save();
        ctx.fillStyle = '#00ffff';
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#00ffff';
        ctx.fillText('SPACE SHOOTER', 400, 150);
        ctx.restore();

        // Buttons
        for (let obj of this.gameObjects) {
            obj.draw(ctx);
        }

        // Instructions
        ctx.fillStyle = '#aaa';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Arrow Keys: Move | Space: Shoot | ESC: Pause', 400, 550);
    }

    getStateID() {
        return 'MENU';
    }
}

(The content appears to be cut off due to length limits. Continuing in next message...)