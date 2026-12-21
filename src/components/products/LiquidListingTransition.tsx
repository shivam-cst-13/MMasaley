"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import type { ProductCategory } from "@/data/catalog";

type LiquidListingTransitionProps = {
  activeCategory: ProductCategory;
  outgoingCategory: ProductCategory | null;
  direction: 1 | -1;
  transitionId: number;
  onTransitionComplete: () => void;
  renderSheet: (category: ProductCategory, isOutgoingPreview: boolean) => ReactNode;
  duration?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
};

type LiquidOverlayUniforms = {
  progress: WebGLUniformLocation | null;
  direction: WebGLUniformLocation | null;
  aspect: WebGLUniformLocation | null;
  velocity: WebGLUniformLocation | null;
  pointerY: WebGLUniformLocation | null;
  tintFrom: WebGLUniformLocation | null;
  tintTo: WebGLUniformLocation | null;
  effects: WebGLUniformLocation | null;
};

type LiquidOverlayGL = {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  vao: WebGLVertexArrayObject;
  uniforms: LiquidOverlayUniforms;
};

const VERTEX_SHADER = `#version 300 es
precision highp float;
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * React Bits LiquidDrag-inspired transparent WebGL2 liquid-glass lens,
 * chromatic dispersion fringes & specular gleam sweep overlay.
 */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;

uniform float uProgress;
uniform float uDirection;
uniform float uAspect;
uniform float uVelocity;
uniform float uPointerY;
uniform vec3 uTintFrom;
uniform vec3 uTintTo;
uniform vec3 uEffects;

float bell(float x) { return exp(-x * x); }

void main() {
  float progress = clamp(uProgress, 0.0, 1.0);
  float amount = smoothstep(0.0, 0.16, min(progress, 1.0 - progress));
  if (amount <= 0.001) {
    fragColor = vec4(0.0);
    return;
  }

  float speed = clamp(uVelocity, -3.0, 3.0);
  float y = uv.y - uPointerY;
  float bow = bell(y * 3.1);
  float curl = cos(uv.y * 6.2831853 - 0.45) * 0.017;
  float ripple = sin(uv.y * 12.0 + progress * 10.5) * 0.014 * uEffects.x;

  float axis = uDirection > 0.0 ? uv.x : (1.0 - uv.x);
  float edge = 1.14 - 1.28 * progress + amount * (curl + ripple + 0.028 * speed - 0.14 * tanh(speed * 0.62) * bow);
  float d = axis - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.15 * bow;
  float x = d / w;

  float lens = bell(x * (14.5 + 2.0 * bow));
  float band = bell(x * 5.8);

  float ridge = x + 0.022 * cos(uv.y * 6.2831853) + 0.007 + 0.007 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.24 * bell(ridge * 58.0) + 0.12 * bell(ridge * 30.0);
  gleam += mix(0.26, 0.05, glint) * bell((ridge + 0.075) * 82.0);
  gleam += mix(0.06, 0.26, glint) * bell((ridge - 0.115) * 84.0);
  gleam += 0.09 * bell((ridge - 0.185) * 46.0) + 0.075 * bell((ridge + 0.155) * 40.0);

  float chromaL = bell((x + 0.048) * 24.0) * uEffects.y;
  float chromaR = bell((x - 0.048) * 24.0) * uEffects.y;

  vec3 goldHighlight = vec3(1.0, 0.91, 0.68);
  vec3 prismLeft = mix(uTintFrom, vec3(0.95, 0.72, 0.32), 0.45);
  vec3 prismRight = mix(uTintTo, vec3(0.98, 0.85, 0.56), 0.35);

  vec3 color = vec3(0.0);
  color += mix(uTintFrom, uTintTo, smoothstep(-0.08, 0.08, d)) * band * 0.46;
  color += prismLeft * chromaL * 0.52;
  color += prismRight * chromaR * 0.52;
  color += goldHighlight * (gleam * 1.45 * uEffects.z + lens * 0.26);

  float shadowBand = bell((x - 0.095) * 18.0) * 0.18 * amount;
  color = max(color - vec3(shadowBand * 0.35), vec3(0.0));

  float alpha = clamp(
    amount * (band * 0.32 + lens * 0.44 + gleam * 0.78 * uEffects.z + (chromaL + chromaR) * 0.26 + shadowBand),
    0.0,
    0.88
  );

  fragColor = vec4(color * alpha, alpha);
}`;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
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

function createOverlayGL(canvas: HTMLCanvasElement): LiquidOverlayGL | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    depth: false,
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const vao = gl.createVertexArray();
  if (!vao) {
    gl.deleteProgram(program);
    return null;
  }

  const loc = (name: string) => gl.getUniformLocation(program, name);
  return {
    gl,
    program,
    vao,
    uniforms: {
      progress: loc("uProgress"),
      direction: loc("uDirection"),
      aspect: loc("uAspect"),
      velocity: loc("uVelocity"),
      pointerY: loc("uPointerY"),
      tintFrom: loc("uTintFrom"),
      tintTo: loc("uTintTo"),
      effects: loc("uEffects"),
    },
  };
}

function buildLiquidClipPolygon(
  progress: number,
  direction: 1 | -1,
  velocity: number,
  distortion: number,
  pointerY = 0.42,
): string {
  const amount = smoothstep(0, 0.16, Math.min(progress, 1 - progress));
  const speed = Math.max(-3, Math.min(3, velocity));
  const samples = 24;
  const edgePoints: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const v = i / samples;
    const y = v - pointerY;
    const bow = Math.exp(-((y * 3.1) ** 2));
    const curl = Math.cos(v * Math.PI * 2 - 0.45) * 0.017;
    const ripple = Math.sin(v * 12.0 + progress * 10.5) * 0.014 * distortion;
    const edgeAxis =
      1.14 -
      1.28 * progress +
      amount * (curl + ripple + 0.028 * speed - 0.14 * Math.tanh(speed * 0.62) * bow);

    const xFraction = direction > 0 ? edgeAxis : 1 - edgeAxis;
    const xPct = Math.max(-8, Math.min(108, xFraction * 100));
    edgePoints.push(`${xPct.toFixed(2)}% ${(v * 100).toFixed(2)}%`);
  }

  if (direction > 0) {
    return `polygon(0% 0%, ${edgePoints.join(", ")}, 0% 100%)`;
  }
  return `polygon(100% 0%, ${edgePoints.join(", ")}, 100% 100%)`;
}

export function LiquidListingTransition({
  activeCategory,
  outgoingCategory,
  direction,
  transitionId,
  onTransitionComplete,
  renderSheet,
  duration = 0.86,
  distortion = 1.1,
  dispersion = 1.1,
  shine = 1,
}: LiquidListingTransitionProps) {
  const filterId = useId().replace(/:/g, "");
  const isTransitioning = outgoingCategory !== null;

  const outgoingRef = useRef<HTMLDivElement>(null);
  const incomingRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const onCompleteRef = useRef(onTransitionComplete);

  useEffect(() => {
    onCompleteRef.current = onTransitionComplete;
  });

  useEffect(() => {
    if (!outgoingCategory || transitionId === 0) return;

    const outgoingEl = outgoingRef.current;
    const incomingEl = incomingRef.current;
    const canvasEl = canvasRef.current;
    if (!outgoingEl || !incomingEl) {
      const id = window.setTimeout(() => onCompleteRef.current(), 0);
      return () => window.clearTimeout(id);
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    let rafId = 0;
    let cancelled = false;

    const resetStyles = () => {
      outgoingEl.style.clipPath = "";
      outgoingEl.style.transform = "";
      outgoingEl.style.filter = "";
      outgoingEl.style.opacity = "";
      outgoingEl.style.transition = "";
      incomingEl.style.transform = "";
      incomingEl.style.opacity = "";
      if (displacementRef.current) {
        displacementRef.current.setAttribute("scale", "0");
      }
    };

    if (prefersReduced) {
      outgoingEl.style.transition = "opacity 180ms ease-out";
      outgoingEl.style.opacity = "0";
      const t = window.setTimeout(() => {
        if (!cancelled) {
          resetStyles();
          onCompleteRef.current();
        }
      }, 190);
      return () => {
        cancelled = true;
        window.clearTimeout(t);
        resetStyles();
      };
    }

    const overlayGL = canvasEl ? createOverlayGL(canvasEl) : null;
    const durationMs = (isMobile ? duration * 0.8 : duration) * 1000;
    const startTime = performance.now();
    let prevProgress = 0;
    let prevTimestamp = startTime;
    let smoothedVelocity = 0;

    const dryTint: [number, number, number] = [0.09, 0.24, 0.15];
    const masaleTint: [number, number, number] = [0.43, 0.12, 0.11];
    const tintFrom = outgoingCategory === "dry-fruits" ? dryTint : masaleTint;
    const tintTo = activeCategory === "masale" ? masaleTint : dryTint;

    if (!isMobile) {
      outgoingEl.style.filter = `url(#liquid-displace-${filterId})`;
    }

    const syncCanvasSize = () => {
      if (!canvasEl || !overlayGL) return;
      const bounds = canvasEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(bounds.width * dpr));
      const h = Math.max(1, Math.round(bounds.height * dpr));
      if (canvasEl.width !== w || canvasEl.height !== h) {
        canvasEl.width = w;
        canvasEl.height = h;
      }
      overlayGL.gl.viewport(0, 0, w, h);
    };

    syncCanvasSize();

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / Math.max(durationMs, 1));
      const progress =
        rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const dt = Math.max(0.001, (now - prevTimestamp) / 1000);
      const instantVel = (progress - prevProgress) / dt;
      smoothedVelocity += (instantVel - smoothedVelocity) * (1 - Math.exp(-dt / 0.045));
      prevProgress = progress;
      prevTimestamp = now;

      const waveBell = Math.sin(progress * Math.PI);

      // 1. Curved LiquidDrag clip-path wipe on outgoing product listing
      outgoingEl.style.clipPath = buildLiquidClipPolygon(
        progress,
        direction,
        smoothedVelocity * (direction > 0 ? 1 : -1),
        distortion,
        0.42,
      );

      // Subtle liquid drag drift on both sheets
      const driftOut = direction > 0 ? -24 * progress : 24 * progress;
      const driftIn = direction > 0 ? 22 * (1 - progress) : -22 * (1 - progress);
      outgoingEl.style.transform = `translate3d(${driftOut.toFixed(2)}px, 0, 0)`;
      incomingEl.style.transform = `translate3d(${driftIn.toFixed(2)}px, 0, 0) scale(${(0.986 + 0.014 * progress).toFixed(4)})`;

      // 2. Dynamic SVG liquid refraction ripple on outgoing cards (desktop)
      if (!isMobile && displacementRef.current && turbulenceRef.current) {
        displacementRef.current.setAttribute("scale", (waveBell * 18 * distortion).toFixed(2));
        turbulenceRef.current.setAttribute(
          "baseFrequency",
          `${(0.008 + waveBell * 0.006).toFixed(4)} ${(0.016 + progress * 0.012).toFixed(4)}`,
        );
      }

      // 3. Real-time WebGL2 Liquid Glass Ridge, Chromatic Dispersion & Specular Gleam
      if (overlayGL && canvasEl && !overlayGL.gl.isContextLost()) {
        syncCanvasSize();
        const { gl, program, vao, uniforms } = overlayGL;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.uniform1f(uniforms.progress, progress);
        gl.uniform1f(uniforms.direction, direction);
        gl.uniform1f(uniforms.aspect, canvasEl.width / Math.max(canvasEl.height, 1));
        gl.uniform1f(uniforms.velocity, smoothedVelocity * (direction > 0 ? 1 : -1));
        gl.uniform1f(uniforms.pointerY, 0.42);
        gl.uniform3fv(uniforms.tintFrom, tintFrom);
        gl.uniform3fv(uniforms.tintTo, tintTo);
        gl.uniform3f(uniforms.effects, distortion, dispersion, shine);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        resetStyles();
        onCompleteRef.current();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (overlayGL && !overlayGL.gl.isContextLost()) {
        overlayGL.gl.deleteVertexArray(overlayGL.vao);
        overlayGL.gl.deleteProgram(overlayGL.program);
      }
      resetStyles();
    };
  }, [
    activeCategory,
    outgoingCategory,
    direction,
    transitionId,
    duration,
    distortion,
    dispersion,
    shine,
    filterId,
  ]);

  return (
    <div className="relative overflow-x-clip">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <filter id={`liquid-displace-${filterId}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.01 0.02"
              numOctaves={2}
              seed={7}
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Incoming Active Products Listing */}
      <div
        ref={incomingRef}
        className="relative z-0 will-change-transform"
        style={{ pointerEvents: isTransitioning ? "none" : "auto" }}
      >
        {renderSheet(activeCategory, false)}
      </div>

      {/* Outgoing Products Listing (swept away along curved LiquidDrag boundary) */}
      {isTransitioning && outgoingCategory && (
        <div
          ref={outgoingRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden will-change-[clip-path,transform]"
        >
          {renderSheet(outgoingCategory, true)}
        </div>
      )}

      {/* Real-time WebGL2 Liquid Glass Ridge, Chromatic Dispersion & Specular Gleam Overlay */}
      {isTransitioning && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <div className="sticky top-[4.5rem] h-[calc(100vh-4.5rem)] w-full overflow-hidden">
            <canvas ref={canvasRef} className="block h-full w-full" />
          </div>
        </div>
      )}
    </div>
  );
}
