// Player class - controllable spaceship
class Player extends GameObject {
    constructor() {
        super();
        this.lives = 3;
        this.score = 0;
        this.shootCooldown = 0;
        this.invincible = false;
        this.invincibleTimer = 0;
    }

    load(params) {
        super.load(params);
        this.currentRow = 1;
    }

    update() {
        // Handle input
        this.handleInput();

        // Update physics
        super.update();

        // Apply friction
        this.velocity = this.velocity.multiply(0.92);

        // Bounds checking
        if (this.position.x < 0) this.position.x = 0;
        if (this.position.x > 800 - this.width) this.position.x = 800 - this.width;
        if (this.position.y < 0) this.position.y = 0;
        if (this.position.y > 600 - this.height) this.position.y = 600 - this.height;

        // Update cooldowns
        if (this.shootCooldown > 0) this.shootCooldown--;
        if (this.invincibleTimer > 0) {
            this.invincibleTimer--;
            if (this.invincibleTimer === 0) this.invincible = false;
        }

        // Animation
        this.currentFrame = Math.floor(Date.now() / 100) % 4 + 1;
    }

    handleInput() {
        const speed = 0.8;

        if (TheInputHandler.isKeyDown('ArrowLeft')) {
            this.velocity.x -= speed;
        }
        if (TheInputHandler.isKeyDown('ArrowRight')) {
            this.velocity.x += speed;
        }
        if (TheInputHandler.isKeyDown('ArrowUp')) {
            this.velocity.y -= speed;
        }
        if (TheInputHandler.isKeyDown('ArrowDown')) {
            this.velocity.y += speed;
        }

        // Shoot
        if (TheInputHandler.isKeyDown('Space') && this.shootCooldown === 0) {
            this.shoot();
            this.shootCooldown = 15;
        }
    }

    shoot() {
        // Dispatch custom event for bullet creation
        window.dispatchEvent(new CustomEvent('playerShoot', {
            detail: {
                x: this.position.x + this.width / 2 - 2,
                y: this.position.y
            }
        }));
    }

    draw(ctx) {
        if (this.invincible && Math.floor(Date.now() / 100) % 2 === 0) {
            return; // Blink when invincible
        }

        // Draw player spaceship
        ctx.save();
        ctx.fillStyle = '#00ff00';
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;

        // Ship body
        ctx.beginPath();
        ctx.moveTo(this.position.x + this.width / 2, this.position.y);
        ctx.lineTo(this.position.x, this.position.y + this.height);
        ctx.lineTo(this.position.x + this.width / 2, this.position.y + this.height - 10);
        ctx.lineTo(this.position.x + this.width, this.position.y + this.height);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Engine glow
        if (Math.floor(Date.now() / 50) % 2 === 0) {
            ctx.fillStyle = '#ffff00';
            ctx.fillRect(this.position.x + this.width / 2 - 3, this.position.y + this.height - 5, 6, 8);
        }

        ctx.restore();
    }

    hit() {
        if (this.invincible) return;

        this.lives--;
        this.invincible = true;
        this.invincibleTimer = 120;

        if (this.lives <= 0) {
            this.isDead = true;
        }
    }
}

// Register with factory
TheGameObjectFactory.registerType('Player', () => new Player());