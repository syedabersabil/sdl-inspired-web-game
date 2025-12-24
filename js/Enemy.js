// Enemy class
class Enemy extends GameObject {
    constructor() {
        super();
        this.health = 1;
        this.shootTimer = 0;
        this.points = 10;
    }

    load(params) {
        super.load(params);
        this.velocity.y = 2 + Math.random() * 2;
        this.velocity.x = (Math.random() - 0.5) * 2;
    }

    update() {
        super.update();

        // Bounce off sides
        if (this.position.x < 0 || this.position.x > 800 - this.width) {
            this.velocity.x *= -1;
        }

        // Remove if off screen
        if (this.position.y > 650) {
            this.isDead = true;
        }

        // Random shooting
        this.shootTimer++;
        if (this.shootTimer > 60 && Math.random() < 0.02) {
            this.shoot();
            this.shootTimer = 0;
        }

        // Animation
        this.currentFrame = Math.floor(Date.now() / 150) % 3 + 1;
    }

    shoot() {
        window.dispatchEvent(new CustomEvent('enemyShoot', {
            detail: {
                x: this.position.x + this.width / 2 - 2,
                y: this.position.y + this.height
            }
        }));
    }

    draw(ctx) {
        // Draw enemy ship
        ctx.save();
        ctx.fillStyle = '#ff0000';
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 2;

        // Ship body
        ctx.beginPath();
        ctx.moveTo(this.position.x + this.width / 2, this.position.y + this.height);
        ctx.lineTo(this.position.x, this.position.y);
        ctx.lineTo(this.position.x + this.width / 2, this.position.y + 10);
        ctx.lineTo(this.position.x + this.width, this.position.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }

    hit() {
        this.health--;
        if (this.health <= 0) {
            this.isDead = true;
            // Create explosion effect
            window.dispatchEvent(new CustomEvent('enemyDestroyed', {
                detail: {
                    x: this.position.x,
                    y: this.position.y,
                    points: this.points
                }
            }));
        }
    }
}

TheGameObjectFactory.registerType('Enemy', () => new Enemy());