"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface WebGLWaterRippleProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  interactive?: boolean;
  ambientIntervalMs?: number;
  refractStrength?: number;
  dropRadius?: number;
  dropStrength?: number;
  paused?: boolean;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const PRECISION_HEADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const PACK_UNPACK_GLSL = `
vec2 packH(float h) {
  float n = clamp(h * 0.5 + 0.5, 0.0, 1.0);
  float iv = floor(n * 65534.0 + 0.5);
  float hi = floor(iv / 256.0);
  float lo = iv - hi * 256.0;
  return vec2(hi / 255.0, lo / 255.0);
}

float unpackH(vec2 p) {
  float hi = floor(p.x * 255.0 + 0.5);
  float lo = floor(p.y * 255.0 + 0.5);
  float n = (hi * 256.0 + lo) / 65534.0;
  return n * 2.0 - 1.0;
}
`;

const DROP_SHADER = `
${PRECISION_HEADER}
uniform sampler2D uSimTex;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uStrength;
uniform float uAspect;
varying vec2 vUv;
${PACK_UNPACK_GLSL}

void main() {
  vec4 data = texture2D(uSimTex, vUv);
  float h = unpackH(data.rg);
  float prev = unpackH(data.ba);

  vec2 d = vUv - uCenter;
  d.x *= uAspect;
  float dist = length(d);

  if (dist < uRadius) {
    float drop = 0.5 - cos((1.0 - dist / uRadius) * 3.14159265) * 0.5;
    h += drop * uStrength;
  }

  gl_FragColor = vec4(packH(h), packH(prev));
}
`;

const UPDATE_SHADER = `
${PRECISION_HEADER}
uniform sampler2D uSimTex;
uniform vec2 uTexel;
uniform float uDamping;
varying vec2 vUv;
${PACK_UNPACK_GLSL}

void main() {
  vec4 center = texture2D(uSimTex, vUv);
  float prev = unpackH(center.ba);
  float curr = unpackH(center.rg);

  float hL = unpackH(texture2D(uSimTex, clamp(vUv - vec2(uTexel.x, 0.0), 0.0, 1.0)).rg);
  float hR = unpackH(texture2D(uSimTex, clamp(vUv + vec2(uTexel.x, 0.0), 0.0, 1.0)).rg);
  float hD = unpackH(texture2D(uSimTex, clamp(vUv - vec2(0.0, uTexel.y), 0.0, 1.0)).rg);
  float hU = unpackH(texture2D(uSimTex, clamp(vUv + vec2(0.0, uTexel.y), 0.0, 1.0)).rg);

  float nextH = ((hL + hR + hD + hU) * 0.5 - prev) * uDamping;

  // Soft boundary absorption so edges never reflect harshly
  float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  nextH *= smoothstep(0.0, 0.04, edge);

  gl_FragColor = vec4(packH(nextH), packH(curr));
}
`;

const RENDER_SHADER = `
${PRECISION_HEADER}
uniform sampler2D uSimTex;
uniform sampler2D uPhotoTex;
uniform vec2 uTexel;
uniform float uCanvasAspect;
uniform float uImageAspect;
uniform float uRefract;
varying vec2 vUv;
${PACK_UNPACK_GLSL}

vec2 coverUv(vec2 uv) {
  vec2 res = uv;
  if (uCanvasAspect > uImageAspect) {
    float scale = uImageAspect / uCanvasAspect;
    res.y = (uv.y - 0.5) * scale + 0.5;
  } else {
    float scale = uCanvasAspect / uImageAspect;
    res.x = (uv.x - 0.5) * scale + 0.5;
  }
  return res;
}

void main() {
  float hL = unpackH(texture2D(uSimTex, clamp(vUv - vec2(uTexel.x, 0.0), 0.0, 1.0)).rg);
  float hR = unpackH(texture2D(uSimTex, clamp(vUv + vec2(uTexel.x, 0.0), 0.0, 1.0)).rg);
  float hD = unpackH(texture2D(uSimTex, clamp(vUv - vec2(0.0, uTexel.y), 0.0, 1.0)).rg);
  float hU = unpackH(texture2D(uSimTex, clamp(vUv + vec2(0.0, uTexel.y), 0.0, 1.0)).rg);

  vec2 grad = vec2(hR - hL, hU - hD);
  vec2 baseUv = coverUv(vUv);
  vec2 offset = grad * uRefract;

  // Subtle realistic liquid chromatic dispersion on ripple crests
  float r = texture2D(uPhotoTex, clamp(baseUv + offset * 1.06, 0.0, 1.0)).r;
  float g = texture2D(uPhotoTex, clamp(baseUv + offset, 0.0, 1.0)).g;
  float b = texture2D(uPhotoTex, clamp(baseUv + offset * 0.94, 0.0, 1.0)).b;
  vec3 color = vec3(r, g, b);

  // Surface normal & Blinn-Phong dusk golden specular gleam
  vec3 normal = normalize(vec3(-grad.x * 16.0, -grad.y * 16.0, 1.0));
  vec3 lightDir = normalize(vec3(-0.35, 0.55, 0.75));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);
  float waveMag = clamp(length(grad) * 6.0, 0.0, 1.0);

  // Warm dusk-gold + coastal aqua caustic glint
  color += vec3(1.0, 0.91, 0.72) * spec * 0.42;
  color += vec3(0.14, 0.38, 0.42) * waveMag * 0.06;

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vsSrc: string,
  fsSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function WebGLWaterRipple({
  src,
  alt,
  priority = false,
  sizes = "100vw",
  className = "",
  imgClassName = "object-cover object-center",
  interactive = true,
  ambientIntervalMs = 2200,
  refractStrength = 0.038,
  dropRadius = 0.045,
  dropStrength = 0.24,
  paused = false,
}: WebGLWaterRippleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const dropQueueRef = useRef<
    Array<{ x: number; y: number; radius: number; strength: number }>
  >([]);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const lastPointerRef = useRef<{ x: number; y: number; time: number }>({
    x: -1,
    y: -1,
    time: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const gl =
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) return;

    const dropProgram = createProgram(gl, VERTEX_SHADER, DROP_SHADER);
    const updateProgram = createProgram(gl, VERTEX_SHADER, UPDATE_SHADER);
    const renderProgram = createProgram(gl, VERTEX_SHADER, RENDER_SHADER);
    if (!dropProgram || !updateProgram || !renderProgram) return;

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const SIM_SIZE = 256;
    // Neutral rest value: 127/255, 255/255 -> exactly 0.0 displacement with 65534 packing
    const initBytes = new Uint8Array(SIM_SIZE * SIM_SIZE * 4);
    for (let i = 0; i < initBytes.length; i += 4) {
      initBytes[i] = 127;
      initBytes[i + 1] = 255;
      initBytes[i + 2] = 127;
      initBytes[i + 3] = 255;
    }

    const simTextures: WebGLTexture[] = [];
    const simFbos: WebGLFramebuffer[] = [];

    for (let i = 0; i < 2; i++) {
      const tex = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (!tex || !fbo) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        SIM_SIZE,
        SIM_SIZE,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        initBytes
      );

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        tex,
        0
      );
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        return;
      }
      simTextures.push(tex);
      simFbos.push(fbo);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const photoTex = gl.createTexture();
    if (!photoTex) return;

    let disposed = false;
    let photoLoaded = false;
    let imageAspect = 16 / 9;
    let currentIndex = 0;
    let inViewport = true;
    let rafId = 0;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      if (disposed) return;
      imageAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      gl.bindTexture(gl.TEXTURE_2D, photoTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      photoLoaded = true;
      setWebglReady(true);

      // Gentle starter pond ripples on initial load
      dropQueueRef.current.push(
        { x: 0.36, y: 0.52, radius: dropRadius * 1.15, strength: dropStrength * 0.9 },
        { x: 0.68, y: 0.38, radius: dropRadius, strength: dropStrength * 0.75 }
      );
    };

    function syncSize() {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(2, Math.round(rect.width * dpr));
      const targetH = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }

    syncSize();
    const resizeObs = new ResizeObserver(syncSize);
    resizeObs.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Ambient pond raindrops
    const ambientTimer = window.setInterval(() => {
      if (!inViewport || pausedRef.current || !photoLoaded) return;
      dropQueueRef.current.push({
        x: 0.14 + Math.random() * 0.72,
        y: 0.16 + Math.random() * 0.68,
        radius: dropRadius * (0.78 + Math.random() * 0.45),
        strength: dropStrength * (0.55 + Math.random() * 0.38),
      });
    }, ambientIntervalMs);

    function bindQuad(program: WebGLProgram) {
      if (!gl) return;
      gl.useProgram(program);
      const posLoc = gl.getAttribLocation(program, "aPosition");
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    }

    function applyDrop(drop: {
      x: number;
      y: number;
      radius: number;
      strength: number;
    }) {
      if (!gl || !canvas) return;
      const nextIndex = 1 - currentIndex;
      const aspect = canvas.width / Math.max(1, canvas.height);

      gl.bindFramebuffer(gl.FRAMEBUFFER, simFbos[nextIndex]);
      gl.viewport(0, 0, SIM_SIZE, SIM_SIZE);
      bindQuad(dropProgram!);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, simTextures[currentIndex]);
      gl.uniform1i(gl.getUniformLocation(dropProgram!, "uSimTex"), 0);
      gl.uniform2f(gl.getUniformLocation(dropProgram!, "uCenter"), drop.x, drop.y);
      gl.uniform1f(gl.getUniformLocation(dropProgram!, "uRadius"), drop.radius);
      gl.uniform1f(
        gl.getUniformLocation(dropProgram!, "uStrength"),
        drop.strength
      );
      gl.uniform1f(gl.getUniformLocation(dropProgram!, "uAspect"), aspect);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      currentIndex = nextIndex;
    }

    function stepSimulation() {
      if (!gl) return;
      const nextIndex = 1 - currentIndex;

      gl.bindFramebuffer(gl.FRAMEBUFFER, simFbos[nextIndex]);
      gl.viewport(0, 0, SIM_SIZE, SIM_SIZE);
      bindQuad(updateProgram!);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, simTextures[currentIndex]);
      gl.uniform1i(gl.getUniformLocation(updateProgram!, "uSimTex"), 0);
      gl.uniform2f(
        gl.getUniformLocation(updateProgram!, "uTexel"),
        1 / SIM_SIZE,
        1 / SIM_SIZE
      );
      gl.uniform1f(gl.getUniformLocation(updateProgram!, "uDamping"), 0.985);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      currentIndex = nextIndex;
    }

    function renderScreen() {
      if (!gl || !canvas) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      bindQuad(renderProgram!);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, simTextures[currentIndex]);
      gl.uniform1i(gl.getUniformLocation(renderProgram!, "uSimTex"), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, photoTex);
      gl.uniform1i(gl.getUniformLocation(renderProgram!, "uPhotoTex"), 1);

      gl.uniform2f(
        gl.getUniformLocation(renderProgram!, "uTexel"),
        1 / SIM_SIZE,
        1 / SIM_SIZE
      );
      gl.uniform1f(
        gl.getUniformLocation(renderProgram!, "uCanvasAspect"),
        canvas.width / Math.max(1, canvas.height)
      );
      gl.uniform1f(
        gl.getUniformLocation(renderProgram!, "uImageAspect"),
        imageAspect
      );
      gl.uniform1f(
        gl.getUniformLocation(renderProgram!, "uRefract"),
        refractStrength
      );

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    const tick = () => {
      if (disposed) return;
      if (photoLoaded && inViewport) {
        if (!pausedRef.current) {
          while (dropQueueRef.current.length > 0) {
            const d = dropQueueRef.current.shift();
            if (d) applyDrop(d);
          }
          stepSimulation();
        }
        renderScreen();
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientTimer);
      resizeObs.disconnect();
      io.disconnect();
      gl.deleteBuffer(quadBuffer);
      gl.deleteTexture(photoTex);
      simTextures.forEach((t) => gl.deleteTexture(t));
      simFbos.forEach((f) => gl.deleteFramebuffer(f));
      gl.deleteProgram(dropProgram);
      gl.deleteProgram(updateProgram);
      gl.deleteProgram(renderProgram);
    };
  }, [src, ambientIntervalMs, refractStrength, dropRadius, dropStrength]);

  function enqueueAtClientPoint(
    clientX: number,
    clientY: number,
    radiusMult: number,
    strengthMult: number,
    throttleMs = 0
  ) {
    if (!interactive || pausedRef.current || !containerRef.current) return;
    const now = performance.now();
    if (throttleMs > 0 && now - lastPointerRef.current.time < throttleMs) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (clientX - rect.left) / rect.width;
    const ny = 1.0 - (clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

    const dx = nx - lastPointerRef.current.x;
    const dy = ny - lastPointerRef.current.y;
    if (throttleMs > 0 && dx * dx + dy * dy < 0.00025) return;

    lastPointerRef.current = { x: nx, y: ny, time: now };
    dropQueueRef.current.push({
      x: nx,
      y: ny,
      radius: dropRadius * radiusMult,
      strength: dropStrength * strengthMult,
    });
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          enqueueAtClientPoint(e.clientX, e.clientY, 0.72, 0.48, 36);
        }
      }}
      onPointerDown={(e) => {
        enqueueAtClientPoint(e.clientX, e.clientY, 1.35, 1.25, 0);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) {
          enqueueAtClientPoint(touch.clientX, touch.clientY, 0.85, 0.65, 42);
        }
      }}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
    >
      {/* Instant LCP + Progressive Fallback Image */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={imgClassName}
      />
      {/* Hardware-Accelerated WebGL Pond Ripple Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full block transition-opacity duration-700 pointer-events-none ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
