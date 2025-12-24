// Game Over State
class GameOverState extends GameState {
    constructor(finalScore = 0) {
        super();
        this.finalScore = finalScore;
    }

    onEnter() {
        // Restart button
        const restartButton = TheGameObjectFactory.create('MenuButton');
        restartButton.load(new LoaderParams(300, 300, 200, 60, 'restartButton', 1, () => {
            TheGame.getStateMachine().changeState(new PlayState());
        }));
        restartButton.setText('PLAY AGAIN');
        this.gameObjects.push(restartButton);

        // Main menu button
        const menuButton = TheGameObjectFactory.create('MenuButton');
        menuButton.load(new LoaderParams(300, 400, 200, 60, 'menuButton', 1, () => {
            TheGame.getStateMachine().changeState(new MenuState());
        }));
        menuButton.setText('MAIN MENU');
        this.gameObjects.push(menuButton);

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

        // Red tint
        ctx.fillStyle = 'rgba(255, 0, 0, 0.1)';
        ctx.fillRect(0, 0, 800, 600);

        // Game Over title
        ctx.save();
        const hue = (Date.now() / 10) % 360;
        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        ctx.font = 'bold 72px Arial';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 30;
        ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
        ctx.fillText('GAME OVER', 400, 150);
        ctx.restore();

        // Final score
        ctx.save();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`Final Score: ${this.finalScore}`, 400, 220);
        ctx.restore();

        // Buttons
        for (let obj of this.gameObjects) {
            obj.draw(ctx);
        }
    }

    getStateID() {
        return 'GAMEOVER';
    }
}