import React, { useEffect, useRef } from 'react';

function WaterRipple() {
  const canvasRef = useRef(null);
  const ripplesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Click handler to spawn a ripple
    const handleDocumentClick = (e) => {
      // Don't spawn ripples on interactive controls like buttons or links
      if (e.target.closest('button, a, select, input, option, [role="button"]')) {
        return;
      }

      const x = e.clientX;
      const y = e.clientY;

      ripplesRef.current.push({
        x,
        y,
        radius: 0,
        maxRadius: 130 + Math.random() * 90,
        opacity: 0.22,
        speed: 1.8 + Math.random() * 0.8,
        rings: 2 + Math.floor(Math.random() * 2), // number of concentric rings
      });
    };

    document.addEventListener('click', handleDocumentClick);

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ripples = ripplesRef.current;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        
        // Update ripple properties
        r.radius += r.speed;
        r.opacity = Math.max(0, 0.22 * (1 - r.radius / r.maxRadius));

        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        // Draw multiple concentric rings
        for (let ring = 0; ring < r.rings; ring++) {
          const ringRad = r.radius - ring * 22;
          if (ringRad <= 0) continue;

          ctx.beginPath();
          ctx.arc(r.x, r.y, ringRad, 0, Math.PI * 2);
          
          // Shimmering gold stroke
          ctx.strokeStyle = `rgba(212, 168, 83, ${r.opacity * (1 - ring * 0.25)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Soft translucent fill for the innermost ring
          if (ring === 0) {
            ctx.fillStyle = `rgba(212, 168, 83, ${r.opacity * 0.04})`;
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('click', handleDocumentClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[90] w-full h-full cursor-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

export default WaterRipple;
