"use client";

import React, { useEffect, useRef, useState } from "react";

export interface GlassShatterSlide {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  caption: string;
  subcaption?: string;
}

interface WebGLGlassShatterProps {
  slides: GlassShatterSlide[];
  autoIntervalMs?: number;
  shatterDurationMs?: number;
  paused?: boolean;
  interactive?: boolean;
  requestedIndex?: { index: number; nonce: number } | null;
  syncedIndex?: number;
  onSlideChange?: (index: number) => void;
  priority?: boolean;
  className?: string;
}

const PRECISION_HEADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const BG_VS = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const BG_FS = `
${PRECISION_HEADER}
uniform sampler2D uTex;
uniform float uCanvasAspect;
uniform float uImageAspect;
uniform float uZoom;
varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  vec2 res = (uv - 0.5) / uZoom + 0.5;
  if (uCanvasAspect > uImageAspect) {
    float scale = uImageAspect / uCanvasAspect;
    res.y = (res.y - 0.5) * scale + 0.5;
  } else {
    float scale = uCanvasAspect / uImageAspect;
    res.x = (res.x - 0.5) * scale + 0.5;
  }
  return res;
}

void main() {
  gl_FragColor = texture2D(uTex, clamp(coverUv(vUv), 0.0, 1.0));
}
`;

const SHARD_VS = `
attribute vec2 aPos;
attribute vec2 aCentroid;
attribute vec3 aBary;
attribute vec4 aRand;

uniform float uProgress;
uniform vec2 uImpact;
uniform float uAspect;

varying vec2 vUv;
varying vec3 vBary;
varying vec3 vNormal;
varying float vFlight;
varying float vDelay;

vec3 rotateAxis(vec3 v, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

void main() {
  vUv = aPos * 0.5 + 0.5;
  vBary = aBary;
  vDelay = aRand.w;

  // Phase 1: spiderweb fracture shock tremor before shards detach
  float shock = sin(min(uProgress / 0.18, 1.0) * 3.14159265) * 0.008;
  vec2 dir = aCentroid - uImpact;
  float dist = max(0.001, length(dir));
  vec2 dirNorm = dir / dist;

  // Phase 2: staggered 3D explosion, tumble & gravity fall
  float flight = clamp((uProgress - 0.14 - aRand.w) / 0.86, 0.0, 1.0);
  vFlight = flight;

  vec3 local = vec3(aPos - aCentroid, 0.0);
  local.x *= uAspect;

  vec3 axis = normalize(vec3(cos(aRand.y), sin(aRand.y), 0.35));
  float angle = flight * aRand.z;
  vec3 rotated = rotateAxis(local, axis, angle);
  vNormal = rotateAxis(vec3(0.0, 0.0, 1.0), axis, angle);

  rotated.x /= uAspect;

  vec2 burst = dirNorm * aRand.x * flight * 1.15;
  float gravity = -1.45 * flight * flight;
  float zDepth = (0.28 + aRand.x * 0.65) * flight;

  vec2 finalPos = aCentroid + rotated.xy + dirNorm * shock + burst + vec2(0.0, gravity);
  float persp = 1.0 + zDepth * 0.32;
  finalPos = (finalPos - aCentroid) * persp + aCentroid;

  gl_Position = vec4(finalPos, 0.0, 1.0);
}
`;

const SHARD_FS = `
${PRECISION_HEADER}
uniform sampler2D uTex;
uniform float uCanvasAspect;
uniform float uImageAspect;
uniform float uProgress;

varying vec2 vUv;
varying vec3 vBary;
varying vec3 vNormal;
varying float vFlight;
varying float vDelay;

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
  vec3 n = normalize(vNormal);
  vec2 refractUv = coverUv(vUv) + n.xy * 0.022;
  vec3 color = texture2D(uTex, clamp(refractUv, 0.0, 1.0)).rgb;

  // Razor-sharp glass fracture edge highlight
  float edgeDist = min(min(vBary.x, vBary.y), vBary.z);
  float crackReveal = smoothstep(0.0, 0.16, uProgress - vDelay * 0.45);
  float crackEdge = (1.0 - smoothstep(0.0, 0.052, edgeDist)) * crackReveal;

  // Warm gold + icy crystalline glass rim
  color = mix(color, vec3(0.95, 0.98, 1.0), crackEdge * 0.65);
  color += vec3(1.0, 0.88, 0.62) * crackEdge * 0.45;

  // Dynamic specular flash as 3D shard tumbles in coastal light
  vec3 lightDir = normalize(vec3(-0.35, 0.6, 0.72));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, halfVec), 0.0), 26.0) * smoothstep(0.0, 0.2, vFlight);
  color += vec3(1.0, 0.95, 0.84) * spec * 0.58;

  // Slight glass tint on tilted faces
  color += vec3(0.10, 0.30, 0.38) * (1.0 - abs(n.z)) * 0.35;

  float alpha = 1.0 - smoothstep(0.66, 0.98, vFlight);
  gl_FragColor = vec4(color, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(
  gl: WebGLRenderingContext,
  vsSrc: string,
  fsSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

// Procedural radial spiderweb glass fracture mesh covering all [-1, 1]^2 NDC
function buildRadialGlassMesh(impactX: number, impactY: number): {
  data: Float32Array;
  vertexCount: number;
} {
  const maxDist =
    Math.hypot(Math.abs(impactX) + 1.0, Math.abs(impactY) + 1.0) + 0.18;
  const ringFracs = [0.0, 0.07, 0.17, 0.32, 0.52, 0.76, 1.04];
  const spokes = 22;

  // Generate spoke angles with organic jitter
  const angles: number[] = [];
  for (let s = 0; s < spokes; s++) {
    const base = (s / spokes) * Math.PI * 2;
    const jitter = ((Math.random() - 0.5) * 0.45 * Math.PI * 2) / spokes;
    angles.push(base + jitter);
  }

  // Generate ring points [ringIdx][spokeIdx]
  const pts: Array<Array<[number, number]>> = [];
  for (let r = 0; r < ringFracs.length; r++) {
    const ring: Array<[number, number]> = [];
    for (let s = 0; s < spokes; s++) {
      if (r === 0) {
        ring.push([impactX, impactY]);
      } else {
        const radJitter = 1.0 + (Math.random() - 0.5) * 0.24;
        const angJitter =
          ((Math.random() - 0.5) * 0.22 * Math.PI * 2) / spokes;
        const radius = ringFracs[r] * maxDist * radJitter;
        const ang = angles[s] + angJitter;
        ring.push([
          impactX + Math.cos(ang) * radius,
          impactY + Math.sin(ang) * radius,
        ]);
      }
    }
    pts.push(ring);
  }

  const out: number[] = [];

  function pushTriangle(
    p0: [number, number],
    p1: [number, number],
    p2: [number, number]
  ) {
    const cx = (p0[0] + p1[0] + p2[0]) / 3;
    const cy = (p0[1] + p1[1] + p2[1]) / 3;
    const dist = Math.hypot(cx - impactX, cy - impactY);

    const speed = 0.35 + Math.random() * 0.75;
    const axisAng = Math.random() * Math.PI * 2;
    const spin = (Math.random() > 0.5 ? 1 : -1) * (4.2 + Math.random() * 7.2);
    const delay =
      Math.min(0.24, (dist / maxDist) * 0.24) + Math.random() * 0.04;

    const verts: Array<[number, number, number, number, number]> = [
      [p0[0], p0[1], 1, 0, 0],
      [p1[0], p1[1], 0, 1, 0],
      [p2[0], p2[1], 0, 0, 1],
    ];

    for (const [x, y, b0, b1, b2] of verts) {
      out.push(
        x,
        y,
        cx,
        cy,
        b0,
        b1,
        b2,
        speed,
        axisAng,
        spin,
        delay
      );
    }
  }

  for (let r = 0; r < ringFracs.length - 1; r++) {
    for (let s = 0; s < spokes; s++) {
      const sNext = (s + 1) % spokes;
      const p00 = pts[r][s];
      const p01 = pts[r][sNext];
      const p10 = pts[r + 1][s];
      const p11 = pts[r + 1][sNext];

      if (r === 0) {
        pushTriangle(p00, p10, p11);
      } else if ((r + s) % 2 === 0) {
        pushTriangle(p00, p10, p11);
        pushTriangle(p00, p11, p01);
      } else {
        pushTriangle(p00, p10, p01);
        pushTriangle(p10, p11, p01);
      }
    }
  }

  return {
    data: new Float32Array(out),
    vertexCount: out.length / 11,
  };
}

export function WebGLGlassShatter({
  slides,
  autoIntervalMs = 5200,
  shatterDurationMs = 1450,
  paused = false,
  interactive = true,
  requestedIndex = null,
  syncedIndex,
  onSlideChange,
  priority = false,
  className = "",
}: WebGLGlassShatterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean | null>(
    null
  );
  const currentIdxRef = useRef(0);
  const jumpSlideRef = useRef<((idx: number) => void) | null>(null);

  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const onSlideChangeRef = useRef(onSlideChange);
  useEffect(() => {
    onSlideChangeRef.current = onSlideChange;
  }, [onSlideChange]);

  const triggerShatterRef = useRef<
    ((impactX?: number, impactY?: number, targetIdx?: number) => void) | null
  >(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      setWebglReady(false);
      setIsDesktopViewport(mq.matches);
    };
    const raf = window.requestAnimationFrame(() => {
      setIsDesktopViewport(mq.matches);
    });
    mq.addEventListener("change", onChange);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Sync hidden or paired instances (e.g., Desktop <-> Mobile resize without reload)
  useEffect(() => {
    if (typeof syncedIndex !== "number" || slides.length === 0) return;
    const bounded = ((syncedIndex % slides.length) + slides.length) % slides.length;
    if (currentIdxRef.current === bounded) return;
    const el = containerRef.current;
    const isHidden = !el || el.offsetWidth <= 10 || el.offsetHeight <= 10;
    if (isHidden || pausedRef.current) {
      currentIdxRef.current = bounded;
      jumpSlideRef.current?.(bounded);
    }
  }, [syncedIndex, slides.length]);

  // Respond to external slide selection requests (dots / next button)
  const lastNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!requestedIndex) return;
    if (lastNonceRef.current === requestedIndex.nonce) return;
    lastNonceRef.current = requestedIndex.nonce;
    triggerShatterRef.current?.(0.0, 0.05, requestedIndex.index);
  }, [requestedIndex]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || slides.length === 0 || isDesktopViewport === null) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (slides.length <= 1) return;
      const timer = window.setInterval(() => {
        if (pausedRef.current) return;
        setFallbackIndex((prev) => {
          const next = (prev + 1) % slides.length;
          onSlideChangeRef.current?.(next);
          return next;
        });
      }, autoIntervalMs);
      return () => window.clearInterval(timer);
    }

    const gl =
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: true,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) return;

    const bgProgram = createProgram(gl, BG_VS, BG_FS);
    const shardProgram = createProgram(gl, SHARD_VS, SHARD_FS);
    if (!bgProgram || !shardProgram) return;

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const shardBuffer = gl.createBuffer();
    if (!quadBuffer || !shardBuffer) return;

    const textures: Array<{
      tex: WebGLTexture;
      aspect: number;
      loaded: boolean;
    }> = [];

    let disposed = false;
    let currentIdx = Math.min(currentIdxRef.current, slides.length - 1);
    let nextIdx = currentIdx;
    let shattering = false;
    let shatterStart = 0;
    let impactX = 0;
    let impactY = 0;
    let shardVertexCount = 0;
    let inViewport = true;
    let rafId = 0;

    jumpSlideRef.current = (idx: number) => {
      if (shattering) return;
      currentIdx = Math.min(idx, slides.length - 1);
      nextIdx = currentIdx;
      currentIdxRef.current = currentIdx;
    };

    slides.forEach((slide, idx) => {
      const tex = gl.createTexture();
      if (!tex) return;
      const entry = { tex, aspect: 16 / 9, loaded: false };
      textures.push(entry);

      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = isDesktopViewport ? slide.desktopSrc : slide.mobileSrc;
      img.onload = () => {
        if (disposed) return;
        entry.aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          img
        );
        entry.loaded = true;
        if (idx === currentIdx) {
          setWebglReady(true);
        }
      };
    });

    function syncSize() {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 10 || rect.height <= 10) return;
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

    function startShatter(ix = 0, iy = 0, explicitTarget?: number) {
      if (!gl || !container || slides.length <= 1 || shattering) return;
      if (container.offsetWidth <= 10 || container.offsetHeight <= 10) return;
      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      let target =
        typeof explicitTarget === "number"
          ? explicitTarget % slides.length
          : (currentIdx + 1) % slides.length;
      if (target === currentIdx) return;

      // Ensure target texture is ready; otherwise pick any loaded next texture
      if (!textures[target]?.loaded) {
        const readyAlt = textures.findIndex((t, i) => i !== currentIdx && t.loaded);
        if (readyAlt === -1) return;
        target = readyAlt;
      }

      impactX = Math.max(-0.92, Math.min(0.92, ix));
      impactY = Math.max(-0.92, Math.min(0.92, iy));
      const mesh = buildRadialGlassMesh(impactX, impactY);
      shardVertexCount = mesh.vertexCount;

      gl.bindBuffer(gl.ARRAY_BUFFER, shardBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.DYNAMIC_DRAW);

      nextIdx = target;
      shattering = true;
      shatterStart = performance.now();
      currentIdxRef.current = nextIdx;
      setFallbackIndex(nextIdx);
      onSlideChangeRef.current?.(nextIdx);
    }

    triggerShatterRef.current = startShatter;

    const autoTimer = window.setInterval(() => {
      if (
        !inViewport ||
        pausedRef.current ||
        shattering ||
        slides.length <= 1 ||
        container.offsetWidth <= 10 ||
        container.offsetHeight <= 10
      ) {
        return;
      }
      const rx = (Math.random() - 0.5) * 0.9;
      const ry = (Math.random() - 0.5) * 0.7;
      startShatter(rx, ry);
    }, autoIntervalMs);

    function drawBackground(texIdx: number, zoom: number) {
      if (!gl || !canvas) return;
      const entry = textures[texIdx];
      if (!entry || !entry.loaded) return;

      gl.disable(gl.BLEND);
      gl.useProgram(bgProgram!);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      const posLoc = gl.getAttribLocation(bgProgram!, "aPos");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, entry.tex);
      gl.uniform1i(gl.getUniformLocation(bgProgram!, "uTex"), 0);
      gl.uniform1f(
        gl.getUniformLocation(bgProgram!, "uCanvasAspect"),
        canvas.width / Math.max(1, canvas.height)
      );
      gl.uniform1f(
        gl.getUniformLocation(bgProgram!, "uImageAspect"),
        entry.aspect
      );
      gl.uniform1f(gl.getUniformLocation(bgProgram!, "uZoom"), zoom);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function drawShards(texIdx: number, progress: number) {
      if (!gl || !canvas || shardVertexCount === 0) return;
      const entry = textures[texIdx];
      if (!entry || !entry.loaded) return;

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(shardProgram!);
      gl.bindBuffer(gl.ARRAY_BUFFER, shardBuffer);

      const stride = 11 * 4;
      const posLoc = gl.getAttribLocation(shardProgram!, "aPos");
      const cenLoc = gl.getAttribLocation(shardProgram!, "aCentroid");
      const baryLoc = gl.getAttribLocation(shardProgram!, "aBary");
      const randLoc = gl.getAttribLocation(shardProgram!, "aRand");

      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(cenLoc);
      gl.vertexAttribPointer(cenLoc, 2, gl.FLOAT, false, stride, 2 * 4);
      gl.enableVertexAttribArray(baryLoc);
      gl.vertexAttribPointer(baryLoc, 3, gl.FLOAT, false, stride, 4 * 4);
      gl.enableVertexAttribArray(randLoc);
      gl.vertexAttribPointer(randLoc, 4, gl.FLOAT, false, stride, 7 * 4);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, entry.tex);
      gl.uniform1i(gl.getUniformLocation(shardProgram!, "uTex"), 0);
      gl.uniform1f(gl.getUniformLocation(shardProgram!, "uProgress"), progress);
      gl.uniform2f(
        gl.getUniformLocation(shardProgram!, "uImpact"),
        impactX,
        impactY
      );
      const canvasAspect = canvas.width / Math.max(1, canvas.height);
      gl.uniform1f(gl.getUniformLocation(shardProgram!, "uAspect"), canvasAspect);
      gl.uniform1f(
        gl.getUniformLocation(shardProgram!, "uCanvasAspect"),
        canvasAspect
      );
      gl.uniform1f(
        gl.getUniformLocation(shardProgram!, "uImageAspect"),
        entry.aspect
      );

      gl.drawArrays(gl.TRIANGLES, 0, shardVertexCount);
      gl.disable(gl.BLEND);
    }

    const tick = (now: number) => {
      if (disposed) return;
      if (
        inViewport &&
        container.offsetWidth > 10 &&
        container.offsetHeight > 10 &&
        canvas.width > 10 &&
        canvas.height > 10 &&
        textures[currentIdx]?.loaded
      ) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        if (shattering) {
          const progress = Math.min(
            1,
            (now - shatterStart) / Math.max(400, shatterDurationMs)
          );
          const settleZoom = 1.045 - 0.045 * (1 - Math.pow(1 - progress, 3));
          drawBackground(nextIdx, settleZoom);
          drawShards(currentIdx, progress);

          if (progress >= 1) {
            shattering = false;
            currentIdx = nextIdx;
            currentIdxRef.current = currentIdx;
          }
        } else {
          drawBackground(currentIdx, 1.0);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      triggerShatterRef.current = null;
      jumpSlideRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.clearInterval(autoTimer);
      resizeObs.disconnect();
      io.disconnect();
      gl.deleteBuffer(quadBuffer);
      gl.deleteBuffer(shardBuffer);
      textures.forEach((t) => gl.deleteTexture(t.tex));
      gl.deleteProgram(bgProgram);
      gl.deleteProgram(shardProgram);
    };
  }, [slides, isDesktopViewport, autoIntervalMs, shatterDurationMs]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = (1 - (e.clientY - rect.top) / rect.height) * 2 - 1;
    triggerShatterRef.current?.(nx, ny);
  }

  const effectiveFallbackIndex =
    typeof syncedIndex === "number" && slides.length > 0
      ? ((syncedIndex % slides.length) + slides.length) % slides.length
      : fallbackIndex;
  const activeFallback = slides[effectiveFallbackIndex] || slides[0];

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      className={`relative w-full h-full overflow-hidden select-none cursor-pointer ${className}`}
    >
      {/* Responsive LCP + Reduced-Motion Fallback Image (zero duplicate preload) */}
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(min-width: 768px)" srcSet={activeFallback.desktopSrc} />
        <img
          src={activeFallback.mobileSrc}
          alt={activeFallback.alt}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />
      </picture>

      {/* Hardware-Accelerated 3D WebGL Glass Shatter Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full block transition-opacity duration-500 pointer-events-none ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
