// Confetti animation system
class ConfettiSystem {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.confettiPieces = [];
        this.animationId = null;
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createConfetti(count = 100) {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
        
        for (let i = 0; i < count; i++) {
            this.confettiPieces.push({
                x: Math.random() * this.canvas.width,
                y: -20,
                width: Math.random() * 10 + 5,
                height: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5,
                velocityX: Math.random() * 4 - 2,
                velocityY: Math.random() * 3 + 2,
                gravity: 0.15,
                opacity: 1
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
            const piece = this.confettiPieces[i];
            
            // Update position
            piece.x += piece.velocityX;
            piece.y += piece.velocityY;
            piece.velocityY += piece.gravity;
            piece.rotation += piece.rotationSpeed;
            
            // Draw confetti piece
            this.ctx.save();
            this.ctx.translate(piece.x, piece.y);
            this.ctx.rotate((piece.rotation * Math.PI) / 180);
            this.ctx.fillStyle = piece.color;
            this.ctx.globalAlpha = piece.opacity;
            this.ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
            this.ctx.restore();
            
            // Remove confetti that's off screen
            if (piece.y > this.canvas.height + 20) {
                this.confettiPieces.splice(i, 1);
            }
        }
        
        if (this.confettiPieces.length > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.stopAnimation();
        }
    }
    
    start() {
        this.createConfetti(150);
        this.animate();
    }
    
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    clear() {
        this.confettiPieces = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.stopAnimation();
    }
}
