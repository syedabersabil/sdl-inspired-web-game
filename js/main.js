// Main entry point
window.addEventListener('load', () => {
    console.log('Starting game initialization...');

    // Initialize game
    if (TheGame.init('SDL-Inspired Game', 800, 600)) {
        console.log('Game init success!');
        
        // Start game loop
        let lastTime = performance.now();
        let fpsTimer = 0;
        let fpsCounter = 0;

        function gameLoop(currentTime) {
            if (!TheGame.running) return;

            const deltaTime = currentTime - lastTime;
            lastTime = currentTime;

            // FPS calculation
            fpsTimer += deltaTime;
            fpsCounter++;
            if (fpsTimer >= 1000) {
                TheGame.actualFPS = fpsCounter;
                fpsCounter = 0;
                fpsTimer = 0;
            }

            // Fixed timestep (optional - comment out for variable timestep)
            // if (deltaTime >= TheGame.frameDelay) {
                TheGame.handleEvents();
                TheGame.update();
                TheGame.render();
            // }

            requestAnimationFrame(gameLoop);
        }

        // Start the loop
        requestAnimationFrame(gameLoop);

    } else {
        console.error('Game initialization failed!');
    }
});

// Handle window visibility
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause game when tab is hidden
        if (TheGame.running && TheGame.getStateMachine().gameStates.length > 0) {
            const currentState = TheGame.getStateMachine().gameStates[
                TheGame.getStateMachine().gameStates.length - 1
            ];
            if (currentState.getStateID() === 'PLAY') {
                TheGame.getStateMachine().pushState(new PauseState());
            }
        }
    }
});