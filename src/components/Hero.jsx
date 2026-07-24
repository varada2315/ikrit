import React, { useEffect, useRef } from 'react';

export default function Hero({ onExploreClick, onDealerClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function syncSize() {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(syncSize);
      observer.observe(canvas);
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;

void main() {
    vec2 uv = v_texCoord;
    float light = 0.5 + 0.2 * sin(uv.x * 2.0 + u_time * 0.5) + 0.1 * cos(uv.y * 3.0 - u_time * 0.3);
    vec3 color = vec3(0.05, 0.05, 0.05) * light;
    float warmGlow = distance(uv, vec2(1.0, 0.0)) * 0.35;
    color += vec3(0.15, 0.06, 0.0) * (1.0 - warmGlow) * 0.5;
    gl_FragColor = vec4(color, 0.4);
}`;

    function cs(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');

    let animId;
    function render(t) {
      if (typeof ResizeObserver === 'undefined') syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animId = requestAnimationFrame(render);
    }
    animId = requestAnimationFrame(render);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[85vh] w-full flex items-center overflow-hidden bg-surface py-12 md:py-20">
      {/* Background Image */}
      <img 
        src="/images/ikrit_hero_bg.jpg" 
        alt="iKRiT Brushed Metallic Titanium Hero Backdrop" 
        className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
      />

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-[#131313]/60" />

      {/* WebGL Canvas Shader */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-50 mix-blend-screen">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-margin-desktop max-w-container-max mx-auto">
        <div className="max-w-4xl space-y-5 sm:space-y-6">
          <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-5xl lg:text-6xl text-on-surface tracking-tight leading-tight drop-shadow-xl">
            Transform Your Furniture with <span className="text-primary-container">Premium Hardware</span> that Lasts Forever
          </h1>

          <p className="font-['Inter'] text-base sm:text-lg md:text-xl text-[#e2bfb0]/90 max-w-2xl font-normal leading-relaxed drop-shadow">
            Transforming Furniture Hardware, One Precision-Engineered Piece at a Time. Excellence forged in industrial strength.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-3 w-full sm:w-auto">
            <button 
              className="primary-btn w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base active:scale-95 transition-transform"
              onClick={onExploreClick}
            >
              Explore Products
            </button>
            <button 
              className="secondary-btn w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base backdrop-blur-md active:scale-95 transition-transform"
              onClick={onDealerClick}
            >
              Become a Dealer
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="material-symbols-outlined text-on-surface-variant text-2xl sm:text-3xl">
          keyboard_double_arrow_down
        </span>
      </div>
    </section>
  );
}
