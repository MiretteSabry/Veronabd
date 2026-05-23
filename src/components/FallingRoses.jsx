import React, { useEffect, useRef } from 'react';

const FallingRoses = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let particles = [];
    const colors = {
      rose: ['#FF4D6D', '#C8102E', '#FF758F', '#A4161A'],
      sparkle: ['#D8F3DC', '#95D5B2', '#52B788', '#F3E5AB'],
      heart: ['#FF85A1', '#FFB3C1', '#C8102E']
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    class Particle {
      constructor(type) {
        this.type = type; // 'rose', 'sparkle', 'heart'
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : -20;
        this.size = Math.random() * (this.type === 'sparkle' ? 4 : 12) + (this.type === 'sparkle' ? 2 : 6);
        this.speedY = Math.random() * 1.2 + 0.6;
        this.speedX = Math.random() * 0.6 - 0.3;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() * 0.02 - 0.01) * 2;
        this.opacity = Math.random() * 0.5 + 0.4;
        this.swingSpeed = Math.random() * 0.02 + 0.005;
        this.swingRange = Math.random() * 1.5 + 0.5;
        this.swingStep = Math.random() * 100;
        
        // Pick custom colors based on particle type
        const typeColors = colors[this.type];
        this.color = typeColors[Math.floor(Math.random() * typeColors.length)];
      }

      update() {
        this.y += this.speedY;
        this.swingStep += this.swingSpeed;
        this.x += this.speedX + Math.sin(this.swingStep) * this.swingRange;
        this.angle += this.spin;

        if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        if (this.type === 'rose') {
          // Draw Rose Petal (beautiful droplet/organic shape)
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, this.size/3, 0, this.size);
          ctx.bezierCurveTo(this.size, this.size/3, this.size/2, -this.size/2, 0, 0);
          ctx.fill();
          
          // Accent lines in petal
          ctx.strokeStyle = 'rgba(255,255,255,0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(-this.size/4, this.size/3, 0, this.size * 0.8);
          ctx.stroke();

        } else if (this.type === 'heart') {
          // Draw Heart Shape
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
          ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
          ctx.fill();

        } else if (this.type === 'sparkle') {
          // Draw 4-point magical Shrek/Fiona green star
          ctx.fillStyle = this.color;
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.lineTo(0, this.size);
            ctx.lineTo(this.size * 0.2, 0);
          }
          ctx.fill();

          // Add a soft glow behind green sparkles
          ctx.shadowColor = this.color;
          ctx.shadowBlur = 10;
        }

        ctx.restore();
      }
    }

    // Initialize particles: more roses and sparkles for a dreamy forest princess look
    const initParticles = () => {
      particles = [];
      const numRoses = 35;
      const numSparkles = 40;
      const numHearts = 15;

      for (let i = 0; i < numRoses; i++) particles.push(new Particle('rose'));
      for (let i = 0; i < numSparkles; i++) particles.push(new Particle('sparkle'));
      for (let i = 0; i < numHearts; i++) particles.push(new Particle('heart'));
    };

    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default FallingRoses;
