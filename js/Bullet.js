// Bullet class
class Bullet extends GameObject {
    constructor(isPlayerBullet = true) {
        super();
        this.isPlayerBullet = isPlayerBullet;
    }

    load(params) {
        super.load(params);
        this.velocity.y = this.isPlayerBullet ? -8 : 8;
    }

    update() {
        super.update();

        // Remove if off screen
        if (this.position.y < -20 || this.position.y > 620) {
            this.isDead = true;
        }
    }

    draw(ctx) {
        ctx.fillStyle = this.isPlayerBullet ? '#00ffff' : '#ff00ff';
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        
        // Glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.isPlayerBullet ? '#00ffff' : '#ff00ff';
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        ctx.shadowBlur = 0;
    }
}

TheGameObjectFactory.registerType('Bullet', () => new Bullet());