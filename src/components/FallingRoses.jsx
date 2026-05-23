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
      bow: ['#C8102E', '#D91A2A', '#A4161A', '#FF4D6D'],
      sparkle: ['#13854E', '#52B788', '#95D5B2', '#D4AF37', '#FFFDF9'],
      heart: ['#FF4D6D', '#C8102E', '#FF758F']
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    class Particle {
      constructor(type) {
        this.type = type; // 'bow', 'sparkle', 'heart'
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : -30;
        this.size = Math.random() * (this.type === 'sparkle' ? 4 : 12) + (this.type === 'sparkle' ? 2 : 8);
        this.speedY = Math.random() * 0.8 + 0.4;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() * 0.015 - 0.0075) * 2;
        this.opacity = Math.random() * 0.4 + 0.45;
        this.swingSpeed = Math.random() * 0.015 + 0.005;
        this.swingRange = Math.random() * 1.2 + 0.4;
        this.swingStep = Math.random() * 100;
        
        const typeColors = colors[this.type];
        this.color = typeColors[Math.floor(Math.random() * typeColors.length)];
      }

      update() {
        this.y += this.speedY;
        this.swingStep += this.swingSpeed;
        this.x += this.speedX + Math.sin(this.swingStep) * this.swingRange;
        this.angle += this.spin;

        if (this.y > canvas.height + 30 || this.x < -30 || this.x > canvas.width + 30) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        if (this.type === 'bow') {
          // Draw a beautiful custom red satin ribbon bow
          ctx.fillStyle = this.color;
          
          // Left loop
          ctx.beginPath();
          ctx.ellipse(-this.size * 0.4, -this.size * 0.1, this.size * 0.4, this.size * 0.26, -Math.PI / 6, 0, Math.PI * 2);
          ctx.fill();
          
          // Right loop
          ctx.beginPath();
          ctx.ellipse(this.size * 0.4, -this.size * 0.1, this.size * 0.4, this.size * 0.26, Math.PI / 6, 0, Math.PI * 2);
          ctx.fill();

          // Left tail
          ctx.beginPath();
          ctx.moveTo(-this.size * 0.1, this.size * 0.15);
          ctx.quadraticCurveTo(-this.size * 0.4, this.size * 0.5, -this.size * 0.35, this.size * 0.85);
          ctx.lineTo(-this.size * 0.15, this.size * 0.85);
          ctx.quadraticCurveTo(-this.size * 0.2, this.size * 0.5, 0, this.size * 0.2);
          ctx.fill();

          // Right tail
          ctx.beginPath();
          ctx.moveTo(this.size * 0.1, this.size * 0.15);
          ctx.quadraticCurveTo(this.size * 0.4, this.size * 0.5, this.size * 0.35, this.size * 0.85);
          ctx.lineTo(this.size * 0.15, this.size * 0.85);
          ctx.quadraticCurveTo(this.size * 0.2, this.size * 0.5, 0, this.size * 0.2);
          ctx.fill();

          // Center knot (glowing circular center)
          ctx.fillStyle = '#FFFDF9'; // Soft cream gold knot highlights
          ctx.beginPath();
          ctx.arc(0, 0, this.size * 0.15, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(0, 0, this.size * 0.12, 0, Math.PI * 2);
          ctx.fill();

        } else if (this.type === 'heart') {
          // Draw Heart Shape
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
          ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
          ctx.fill();

        } else if (this.type === 'sparkle') {
          // Draw 4-point magical Shrek/Fiona green & gold stars
          ctx.fillStyle = this.color;
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.lineTo(0, this.size);
            ctx.lineTo(this.size * 0.2, 0);
          }
          ctx.fill();

          ctx.shadowColor = this.color;
          ctx.shadowBlur = 4;
        }

        ctx.restore();
      }
    }

    const initParticles = () => {
      particles = [];
      const numBows = 25;
      const numSparkles = 35;
      const numHearts = 15;

      for (let i = 0; i < numBows; i++) particles.push(new Particle('bow'));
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
      style={{ mixBlendMode: 'multiply' }} /* Blend beautifully over beige background */
    />
  );
};

export default FallingRoses;
