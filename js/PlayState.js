// Play State - main game
class PlayState extends GameState {
    constructor() {
        super();
        this.player = null;
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.score = 0;
        this.enemySpawnTimer = 0;
        this.level = 1;
    }

    onEnter() {
        // Create player
        this.player = TheGameObjectFactory.create('Player');
        this.player.load(new LoaderParams(375, 500, 50, 50, 'player'));
        this.gameObjects.push(this.player);

        // Event listeners for bullets
        this.playerShootHandler = (e) => {
            const bullet = new Bullet(true);
            bullet.load(new LoaderParams(e.detail.x, e.detail.y, 4, 15, 'playerBullet'));
            this.playerBullets.push(bullet);
        };

        this.enemyShootHandler = (e) => {
            const bullet = new Bullet(false);
            bullet.load(new LoaderParams(e.detail.x, e.detail.y, 4, 15, 'enemyBullet'));
            this.enemyBullets.push(bullet);
        };

        this.enemyDestroyedHandler = (e) => {
            this.score += e.detail.points;
            this.player.score += e.detail.points;
        };

        window.addEventListener('playerShoot', this.playerShootHandler);
        window.addEventListener('enemyShoot', this.enemyShootHandler);
        window.addEventListener('enemyDestroyed', this.enemyDestroyedHandler);

        return true;
    }

    onExit() {
        window.removeEventListener('playerShoot', this.playerShootHandler);
        window.removeEventListener('enemyShoot', this.enemyShootHandler);
        window.removeEventListener('enemyDestroyed', this.enemyDestroyedHandler);
        return super.onExit();
    }

    update() {
        // Check for pause
        if (TheInputHandler.isKeyDown('Escape')) {
            TheGame.getStateMachine().pushState(new PauseState());
            return;
        }

        // Update player
        if (this.player && !this.player.isDead) {
            this.player.update();
        }

        // Spawn enemies
        this.enemySpawnTimer++;
        if (this.enemySpawnTimer > 60 - (this.level * 5)) {
            this.spawnEnemy();
            this.enemySpawnTimer = 0;
        }

        // Update enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            this.enemies[i].update();
            if (this.enemies[i].isDead) {
                this.enemies.splice(i, 1);
            }
        }

        // Update bullets
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            this.playerBullets[i].update();
            if (this.playerBullets[i].isDead) {
                this.playerBullets.splice(i, 1);
            }
        }

        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            this.enemyBullets[i].update();
            if (this.enemyBullets[i].isDead) {
                this.enemyBullets.splice(i, 1);
            }
        }

        // Collision detection
        this.checkCollisions();

        // Check game over
        if (this.player && this.player.isDead) {
            TheGame.getStateMachine().changeState(new GameOverState(this.score));
        }

        // Level up
        if (this.score > this.level * 100) {
            this.level++;
        }
    }

    checkCollisions() {
        // Player bullets vs enemies
        for (let bullet of this.playerBullets) {
            for (let enemy of this.enemies) {
                if (CollisionManager.checkCollision(bullet, enemy)) {
                    bullet.isDead = true;
                    enemy.hit();
                }
            }
        }

        // Enemy bullets vs player
        if (this.player && !this.player.invincible) {
            for (let bullet of this.enemyBullets) {
                if (CollisionManager.checkCollision(bullet, this.player)) {
                    bullet.isDead = true;
                    this.player.hit();
                }
            }

            // Enemies vs player
            for (let enemy of this.enemies) {
                if (CollisionManager.checkCollision(enemy, this.player)) {
                    enemy.isDead = true;
                    this.player.hit();
                }
            }
        }
    }

    spawnEnemy() {
        const x = Math.random() * (800 - 40);
        const enemy = TheGameObjectFactory.create('Enemy');
        enemy.load(new LoaderParams(x, -50, 40, 40, 'enemy'));
        this.enemies.push(enemy);
    }

    render(ctx) {
        // Background
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 800, 600);

        // Animated stars
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 150; i++) {
            const x = (i * 73) % 800;
            const y = ((i * 131) + Date.now() / 10) % 600;
            const size = (i % 3) + 1;
            ctx.fillRect(x, y, size, size);
        }

        // Draw all game objects
        if (this.player) this.player.draw(ctx);
        for (let enemy of this.enemies) enemy.draw(ctx);
        for (let bullet of this.playerBullets) bullet.draw(ctx);
        for (let bullet of this.enemyBullets) bullet.draw(ctx);

        // HUD
        ctx.save();
        ctx.fillStyle = '#0f0';
        ctx.font = 'bold 20px Arial';
        ctx.fillText(`Score: ${this.score}`, 10, 30);
        ctx.fillText(`Lives: ${this.player ? this.player.lives : 0}`, 10, 60);
        ctx.fillText(`Level: ${this.level}`, 700, 30);
        ctx.restore();
    }

    getStateID() {
        return 'PLAY';
    }
}