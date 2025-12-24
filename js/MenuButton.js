// Menu Button class
class MenuButton extends GameObject {
    constructor() {
        super();
        this.callback = null;
        this.state = 0; // 0: normal, 1: hover, 2: clicked
        this.text = '';
    }

    load(params) {
        super.load(params);
        this.callback = params.getCallbackID();
    }

    setText(text) {
        this.text = text;
    }

    update() {
        const mouse = TheInputHandler.getMousePosition();
        const rect = this.getRect();

        // Check hover
        if (mouse.x >= rect.x && mouse.x <= rect.x + rect.width &&
            mouse.y >= rect.y && mouse.y <= rect.y + rect.height) {
            this.state = 1;

            // Check click
            if (TheInputHandler.isMouseButtonDown(0)) {
                this.state = 2;
                if (this.callback) {
                    this.callback();
                }
            }
        } else {
            this.state = 0;
        }
    }

    draw(ctx) {
        ctx.save();

        // Button background
        const alpha = this.state === 1 ? 0.8 : (this.state === 2 ? 1.0 : 0.6);
        ctx.fillStyle = `rgba(100, 50, 200, ${alpha})`;
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);

        // Border
        ctx.strokeStyle = this.state === 1 ? '#fff' : '#aaa';
        ctx.lineWidth = 3;
        ctx.strokeRect(this.position.x, this.position.y, this.width, this.height);

        // Text
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.text, this.position.x + this.width / 2, this.position.y + this.height / 2);

        ctx.restore();
    }
}

TheGameObjectFactory.registerType('MenuButton', () => new MenuButton());