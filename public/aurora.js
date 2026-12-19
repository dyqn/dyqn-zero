(async function () {
  const canvas = document.getElementById('aurora-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
  if (!gl) { canvas.style.background = '#111827'; return; }

  const vertSrc = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  let fragSrc;
  try {
    const res = await fetch('/shader.frag');
    fragSrc = await res.text();
  } catch (e) { canvas.style.background = '#111827'; return; }

  const dbg = document.createElement('div');
  dbg.id = 'aurora-debug';
  dbg.style.display = 'none';
  document.body.appendChild(dbg);
  const log = (m) => { dbg.textContent += m + ' | '; console.error(m); };

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      log('shader error: ' + (gl.getShaderInfoLog(s) || '(no log)'));
      return null;
    }
    return s;
  }

  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) { canvas.style.background = '#111827'; return; }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    log('link error: ' + (gl.getProgramInfoLog(prog) || '(no log)'));
    canvas.style.background = '#111827';
    return;
  }
  log('OK');
  gl.useProgram(prog);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = (n) => gl.getUniformLocation(prog, n);
  const uRes = U('u_resolution'), uTime = U('u_time'), uPixel = U('u_pixelRatio');
  const uColors = U('u_colors[0]'), uColorsLen = U('u_colors_length');
  const uContrast = U('u_contrast'), uDistBias = U('u_distBias');
  const uDither = U('u_dither'), uDitherMode = U('u_ditherMode'), uExposure = U('u_exposure');
  const uJellify = U('u_jellify'), uLoop = U('u_loop'), uSaturation = U('u_saturation');
  const uScale = U('u_scale'), uSeed = U('u_seed'), uSpeed = U('u_speed');
  const uTurbAmp = U('u_turbAmp'), uTurbFreq = U('u_turbFreq'), uTurbIter = U('u_turbIter'), uWaveFreq = U('u_waveFreq');

  const colors = [
    [17 / 255, 24 / 255, 39 / 255],
    [37 / 255, 99 / 255, 235 / 255],
    [56 / 255, 189 / 255, 248 / 255],
    [244 / 255, 114 / 255, 182 / 255],
    [253 / 255, 186 / 255, 59 / 255],
  ];
  const flat = new Float32Array(8 * 4);
  colors.forEach((c, i) => { flat[i * 4] = c[0]; flat[i * 4 + 1] = c[1]; flat[i * 4 + 2] = c[2]; flat[i * 4 + 3] = 1; });

  gl.uniform4fv(uColors, flat);
  gl.uniform1i(uColorsLen, colors.length);
  gl.uniform1f(uContrast, 1.1);
  gl.uniform1f(uDistBias, 0.0);
  gl.uniform1f(uDither, 0.08);
  gl.uniform1f(uDitherMode, 2.0);
  gl.uniform1f(uExposure, 1.1);
  gl.uniform1f(uJellify, 1.0);
  gl.uniform1f(uLoop, 0.0); // linear time -> continuous one-way flow (no back-and-forth)
  gl.uniform1f(uSaturation, 1.0);
  gl.uniform1f(uScale, 0.42);
  gl.uniform1f(uSeed, 648.0);
  gl.uniform1f(uSpeed, 0.2); // tuned: visible flow without whole-block drift
  gl.uniform1f(uTurbAmp, 0.6);
  gl.uniform1f(uTurbFreq, 0.1);
  gl.uniform1i(uTurbIter, 7);
  gl.uniform1f(uWaveFreq, 3.8);

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const pw = Math.max(1, Math.floor(w * dpr)), ph = Math.max(1, Math.floor(h * dpr));
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw; canvas.height = ph;
      gl.viewport(0, 0, pw, ph);
    }
  }

  // 忽略系统「减少动态效果」偏好（Windows 关闭动效会让流动背景变静态），始终播放
  const reduce = false;
  const start = performance.now();
  function frame(now) {
    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uPixel, dpr);
    gl.uniform1f(uTime, reduce ? 0 : (now - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
