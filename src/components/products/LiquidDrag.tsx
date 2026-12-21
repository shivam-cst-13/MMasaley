"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./LiquidDrag.css";

export type LiquidDragSlide = {
  title: string;
  image: string;
  background: string;
  color: string;
  imageScale: number;
};

type LiquidDragProps = {
  slides: LiquidDragSlide[];
  activeIndex?: number;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  duration?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  draggable?: boolean;
  keyboard?: boolean;
  showArrows?: boolean;
  loop?: boolean;
  fontFamily?: string;
  className?: string;
};

type Uniforms = {
  fromTexture: WebGLUniformLocation | null;
  toTexture: WebGLUniformLocation | null;
  progress: WebGLUniformLocation | null;
  direction: WebGLUniformLocation | null;
  canvasAspect: WebGLUniformLocation | null;
  fromAspect: WebGLUniformLocation | null;
  toAspect: WebGLUniformLocation | null;
  fromScale: WebGLUniformLocation | null;
  toScale: WebGLUniformLocation | null;
  distortion: WebGLUniformLocation | null;
  dispersion: WebGLUniformLocation | null;
  shine: WebGLUniformLocation | null;
};

type LiquidRenderer = {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  vertexArray: WebGLVertexArrayObject;
  textures: WebGLTexture[];
  uniforms: Uniforms;
  currentIndex: number;
  fromIndex: number;
  toIndex: number;
  progress: number;
  animationFrom: number;
  animationTo: number;
  animationStartedAt: number;
  animationDuration: number;
  animating: boolean;
  queuedIndex: number | null;
  dragging: boolean;
  dragTargetIndex: number;
  dragProgress: number;
  dragDirection: number;
  dragStartX: number;
  dragCurrentX: number;
  frameId: number;
};

const VERTEX_SHADER = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 position = gl_VertexID == 0
    ? vec2(-1.0, -1.0)
    : (gl_VertexID == 1 ? vec2(3.0, -1.0) : vec2(-1.0, 3.0));
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform float uProgress;
uniform float uDirection;
uniform float uCanvasAspect;
uniform float uFromAspect;
uniform float uToAspect;
uniform float uFromScale;
uniform float uToScale;
uniform float uDistortion;
uniform float uDispersion;
uniform float uShine;

vec2 coverUv(vec2 uv, float imageAspect, float imageScale) {
  vec2 covered = uv;
  if (uCanvasAspect > imageAspect) {
    covered.y = (covered.y - 0.5) * (imageAspect / uCanvasAspect) + 0.5;
  } else {
    covered.x = (covered.x - 0.5) * (uCanvasAspect / imageAspect) + 0.5;
  }
  return (covered - 0.5) / imageScale + 0.5;
}

void main() {
  float progress = clamp(uProgress, 0.0, 1.0);
  float axis = uDirection > 0.0 ? vUv.x : 1.0 - vUv.x;
  float edgePosition = mix(1.15, -0.15, progress);
  float wave = sin(vUv.y * 16.0 + progress * 12.0) * 0.025 * uDistortion * sin(progress * 3.14159265);
  float edgeDistance = axis - edgePosition - wave;
  float reveal = smoothstep(-0.055, 0.055, edgeDistance);
  float lens = exp(-abs(edgeDistance) * 34.0) * sin(progress * 3.14159265);
  vec2 bend = vec2(0.04 * lens * uDistortion, wave * 0.6);
  float colorSplit = lens * 0.012 * uDispersion;

  vec2 fromUv = coverUv(vUv + bend, uFromAspect, uFromScale);
  vec2 toUv = coverUv(vUv - bend, uToAspect, uToScale);
  vec3 fromColor = vec3(
    texture(uFrom, fromUv + vec2(colorSplit, 0.0)).r,
    texture(uFrom, fromUv).g,
    texture(uFrom, fromUv - vec2(colorSplit, 0.0)).b
  );
  vec3 toColor = vec3(
    texture(uTo, toUv + vec2(colorSplit, 0.0)).r,
    texture(uTo, toUv).g,
    texture(uTo, toUv - vec2(colorSplit, 0.0)).b
  );
  vec3 color = mix(fromColor, toColor, reveal);
  float highlight = exp(-abs(edgeDistance) * 75.0) * lens * uShine;
  color += vec3(1.0, 0.82, 0.48) * highlight * 0.22;
  outColor = vec4(color, 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create WebGL shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) ?? "Shader compilation failed.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function clampIndex(index: number, length: number, loop: boolean): number {
  if (length < 1) return 0;
  if (loop) return ((index % length) + length) % length;
  return Math.max(0, Math.min(length - 1, index));
}

export function LiquidDrag({
  slides,
  activeIndex,
  initialIndex = 0,
  onIndexChange,
  duration = 0.85,
  distortion = 1,
  dispersion = 1,
  shine = 0.9,
  draggable = true,
  keyboard = true,
  showArrows = true,
  loop = true,
  fontFamily = "Georgia, serif",
  className,
}: LiquidDragProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<LiquidRenderer | null>(null);
  const transitionRef = useRef<(index: number, startProgress?: number) => void>(() => undefined);
  const drawRef = useRef<() => void>(() => undefined);
  const [internalIndex, setInternalIndex] = useState(() =>
    clampIndex(activeIndex ?? initialIndex, slides.length, loop),
  );
  const [webglReady, setWebglReady] = useState(false);
  const displayIndex = clampIndex(activeIndex ?? internalIndex, slides.length, loop);
  const currentSlide = slides[displayIndex] ?? slides[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || slides.length === 0) return;

    let disposed = false;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let resizeObserver: ResizeObserver | null = null;
    const images = slides.map((slide) => {
      const image = new Image();
      image.decoding = "async";
      image.src = slide.image;
      return image;
    });
    const uploaded = slides.map(() => false);

    const updateCanvasSize = (gl: WebGL2RenderingContext) => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(bounds.width * ratio));
      const height = Math.max(1, Math.round(bounds.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const draw = () => {
      const renderer = rendererRef.current;
      if (!renderer || renderer.gl.isContextLost()) return;
      const { gl, uniforms } = renderer;
      updateCanvasSize(gl);
      gl.useProgram(renderer.program);
      gl.bindVertexArray(renderer.vertexArray);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, renderer.textures[renderer.fromIndex]);
      gl.uniform1i(uniforms.fromTexture, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, renderer.textures[renderer.toIndex]);
      gl.uniform1i(uniforms.toTexture, 1);
      gl.uniform1f(uniforms.progress, renderer.progress);
      gl.uniform1f(uniforms.direction, renderer.dragDirection);
      gl.uniform1f(uniforms.canvasAspect, canvas.width / Math.max(canvas.height, 1));
      gl.uniform1f(
        uniforms.fromAspect,
        images[renderer.fromIndex].naturalWidth / Math.max(images[renderer.fromIndex].naturalHeight, 1),
      );
      gl.uniform1f(
        uniforms.toAspect,
        images[renderer.toIndex].naturalWidth / Math.max(images[renderer.toIndex].naturalHeight, 1),
      );
      gl.uniform1f(uniforms.fromScale, slides[renderer.fromIndex].imageScale);
      gl.uniform1f(uniforms.toScale, slides[renderer.toIndex].imageScale);
      gl.uniform1f(uniforms.distortion, distortion);
      gl.uniform1f(uniforms.dispersion, dispersion);
      gl.uniform1f(uniforms.shine, shine);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    drawRef.current = draw;

    const uploadImage = (index: number) => {
      const renderer = rendererRef.current;
      const image = images[index];
      if (!renderer || !image.complete || image.naturalWidth === 0) return;
      const { gl } = renderer;
      gl.bindTexture(gl.TEXTURE_2D, renderer.textures[index]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      uploaded[index] = true;
      if (uploaded.every(Boolean)) {
        setWebglReady(true);
        draw();
      }
    };

    images.forEach((image, index) => {
      image.onload = () => uploadImage(index);
    });

    const initializeRenderer = () => {
      if (disposed) return;
      const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: true,
        premultipliedAlpha: false,
      });
      if (!gl) return;

      try {
        const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        const program = gl.createProgram();
        if (!program) throw new Error("Unable to create WebGL program.");
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          const message = gl.getProgramInfoLog(program) ?? "WebGL program linking failed.";
          gl.deleteProgram(program);
          throw new Error(message);
        }

        const vertexArray = gl.createVertexArray();
        if (!vertexArray) throw new Error("Unable to create WebGL vertex array.");
        const textures = slides.map(() => {
          const texture = gl.createTexture();
          if (!texture) throw new Error("Unable to create WebGL texture.");
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            1,
            1,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            new Uint8Array([0, 0, 0, 255]),
          );
          return texture;
        });
        const getUniform = (name: string) => gl.getUniformLocation(program, name);
        const initial = clampIndex(initialIndex, slides.length, loop);
        const renderer: LiquidRenderer = {
          gl,
          program,
          vertexArray,
          textures,
          uniforms: {
            fromTexture: getUniform("uFrom"),
            toTexture: getUniform("uTo"),
            progress: getUniform("uProgress"),
            direction: getUniform("uDirection"),
            canvasAspect: getUniform("uCanvasAspect"),
            fromAspect: getUniform("uFromAspect"),
            toAspect: getUniform("uToAspect"),
            fromScale: getUniform("uFromScale"),
            toScale: getUniform("uToScale"),
            distortion: getUniform("uDistortion"),
            dispersion: getUniform("uDispersion"),
            shine: getUniform("uShine"),
          },
          currentIndex: initial,
          fromIndex: initial,
          toIndex: initial,
          progress: 1,
          animationFrom: 0,
          animationTo: 1,
          animationStartedAt: 0,
          animationDuration: 0,
          animating: false,
          queuedIndex: null,
          dragging: false,
          dragTargetIndex: initial,
          dragProgress: 0,
          dragDirection: 1,
          dragStartX: 0,
          dragCurrentX: 0,
          frameId: 0,
        };
        rendererRef.current = renderer;
        gl.bindVertexArray(vertexArray);
        updateCanvasSize(gl);
        images.forEach((image, index) => {
          if (image.complete && image.naturalWidth > 0) uploadImage(index);
        });
        draw();
      } catch {
        setWebglReady(false);
      }
    };

    const finishAnimation = (renderer: LiquidRenderer) => {
      renderer.animating = false;
      if (renderer.animationTo >= 1) {
        renderer.currentIndex = renderer.toIndex;
        renderer.fromIndex = renderer.currentIndex;
        renderer.progress = 1;
      } else {
        renderer.toIndex = renderer.currentIndex;
        renderer.fromIndex = renderer.currentIndex;
        renderer.progress = 1;
      }
      draw();
      const queuedIndex = renderer.queuedIndex;
      renderer.queuedIndex = null;
      if (queuedIndex !== null && queuedIndex !== renderer.currentIndex) {
        startAnimation(queuedIndex, 0, 1);
      }
    };

    const animateFrame = (timestamp: number) => {
      const renderer = rendererRef.current;
      if (!renderer || !renderer.animating || disposed) return;
      const elapsed = timestamp - renderer.animationStartedAt;
      const amount = Math.min(1, elapsed / Math.max(renderer.animationDuration, 1));
      const eased = amount * amount * (3 - 2 * amount);
      renderer.progress =
        renderer.animationFrom + (renderer.animationTo - renderer.animationFrom) * eased;
      draw();
      if (amount < 1) {
        renderer.frameId = requestAnimationFrame(animateFrame);
      } else {
        finishAnimation(renderer);
      }
    };

    function startAnimation(targetIndex: number, startProgress = 0, endProgress = 1) {
      const renderer = rendererRef.current;
      if (!renderer) return;
      const target = clampIndex(targetIndex, slides.length, loop);
      if (renderer.animating) {
        if (renderer.toIndex !== target) renderer.queuedIndex = target;
        return;
      }
      if (target === renderer.currentIndex && endProgress === 1) return;

      renderer.fromIndex = renderer.currentIndex;
      renderer.toIndex = target;
      renderer.dragDirection = target >= renderer.currentIndex ? 1 : -1;
      renderer.animationFrom = startProgress;
      renderer.animationTo = endProgress;
      renderer.progress = startProgress;
      if (reducedMotion) {
        renderer.progress = endProgress;
        renderer.animationTo = endProgress;
        finishAnimation(renderer);
        return;
      }
      renderer.animating = true;
      renderer.animationStartedAt = performance.now();
      renderer.animationDuration = duration * 1000 * Math.max(Math.abs(endProgress - startProgress), 0.12);
      renderer.frameId = requestAnimationFrame(animateFrame);
    }

    transitionRef.current = (index, startProgress = 0) => startAnimation(index, startProgress, 1);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      const renderer = rendererRef.current;
      if (renderer) cancelAnimationFrame(renderer.frameId);
      rendererRef.current = null;
      setWebglReady(false);
    };
    const handleContextRestored = () => initializeRenderer();
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
    };
    motionPreference.addEventListener("change", handleMotionPreference);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    initializeRenderer();
    resizeObserver = new ResizeObserver(() => {
      const renderer = rendererRef.current;
      if (renderer) {
        updateCanvasSize(renderer.gl);
        draw();
      }
    });
    resizeObserver.observe(canvas);

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      motionPreference.removeEventListener("change", handleMotionPreference);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      images.forEach((image) => {
        image.onload = null;
      });
      const renderer = rendererRef.current;
      if (renderer) {
        cancelAnimationFrame(renderer.frameId);
        if (!renderer.gl.isContextLost()) {
          renderer.textures.forEach((texture) => renderer.gl.deleteTexture(texture));
          renderer.gl.deleteVertexArray(renderer.vertexArray);
          renderer.gl.deleteProgram(renderer.program);
        }
      }
      rendererRef.current = null;
      transitionRef.current = () => undefined;
      drawRef.current = () => undefined;
    };
  }, [distortion, dispersion, duration, initialIndex, loop, shine, slides]);

  useEffect(() => {
    if (activeIndex === undefined) return;
    transitionRef.current(clampIndex(activeIndex, slides.length, loop));
  }, [activeIndex, loop, slides.length]);

  function requestIndex(index: number, startProgress = 0) {
    const nextIndex = clampIndex(index, slides.length, loop);
    if (nextIndex === displayIndex) return;
    if (activeIndex === undefined) setInternalIndex(nextIndex);
    onIndexChange?.(nextIndex);
    transitionRef.current(nextIndex, startProgress);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    const renderer = rendererRef.current;
    if (!draggable || !renderer || renderer.animating || event.button !== 0 || slides.length < 2) return;
    renderer.dragging = true;
    renderer.dragStartX = event.clientX;
    renderer.dragCurrentX = event.clientX;
    renderer.dragTargetIndex = renderer.currentIndex;
    renderer.dragProgress = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    const renderer = rendererRef.current;
    if (!renderer?.dragging) return;
    renderer.dragCurrentX = event.clientX;
    const delta = event.clientX - renderer.dragStartX;
    const direction = delta < 0 ? 1 : -1;
    const target = clampIndex(renderer.currentIndex + direction, slides.length, loop);
    renderer.dragTargetIndex = target;
    renderer.fromIndex = renderer.currentIndex;
    renderer.toIndex = target;
    renderer.dragDirection = direction;
    renderer.dragProgress = target === renderer.currentIndex
      ? 0
      : Math.min(Math.abs(delta) / Math.max(event.currentTarget.clientWidth, 1), 1);
    renderer.progress = renderer.dragProgress;
    drawRef.current();
  }

  function finishPointer(event: ReactPointerEvent<HTMLCanvasElement>, cancelled = false) {
    const renderer = rendererRef.current;
    if (!renderer?.dragging) return;
    renderer.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const delta = renderer.dragCurrentX - renderer.dragStartX;
    const width = Math.max(event.currentTarget.clientWidth, 1);
    const shouldSwitch = !cancelled && Math.abs(delta) >= Math.max(36, width * 0.12);
    if (shouldSwitch && renderer.dragTargetIndex !== renderer.currentIndex) {
      requestIndex(renderer.dragTargetIndex, renderer.dragProgress);
    } else if (renderer.dragProgress > 0) {
      startReturnAnimation(renderer.dragTargetIndex, renderer.dragProgress);
    }
  }

  function startReturnAnimation(targetIndex: number, fromProgress: number) {
    const renderer = rendererRef.current;
    if (!renderer) return;
    renderer.fromIndex = renderer.currentIndex;
    renderer.toIndex = targetIndex;
    renderer.dragDirection = targetIndex >= renderer.currentIndex ? 1 : -1;
    renderer.animationFrom = fromProgress;
    renderer.animationTo = 0;
    renderer.progress = fromProgress;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      renderer.toIndex = renderer.currentIndex;
      renderer.progress = 1;
      drawRef.current();
      return;
    }
    renderer.animating = true;
    renderer.animationStartedAt = performance.now();
    renderer.animationDuration = duration * 1000 * Math.max(fromProgress, 0.12);
    renderer.frameId = requestAnimationFrame(function returnFrame(timestamp) {
      const activeRenderer = rendererRef.current;
      if (!activeRenderer?.animating) return;
      const amount = Math.min(
        1,
        (timestamp - activeRenderer.animationStartedAt) / Math.max(activeRenderer.animationDuration, 1),
      );
      const eased = amount * amount * (3 - 2 * amount);
      activeRenderer.progress = activeRenderer.animationFrom * (1 - eased);
      drawRef.current();
      if (amount < 1) {
        activeRenderer.frameId = requestAnimationFrame(returnFrame);
      } else {
        activeRenderer.animating = false;
        activeRenderer.toIndex = activeRenderer.currentIndex;
        activeRenderer.fromIndex = activeRenderer.currentIndex;
        activeRenderer.progress = 1;
        drawRef.current();
      }
    });
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (!keyboard || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    requestIndex(displayIndex + (event.key === "ArrowRight" ? 1 : -1));
  }

  if (!currentSlide) return null;

  const rootStyle: CSSProperties = {
    backgroundColor: currentSlide.background,
    fontFamily,
  };

  return (
    <div
      className={`liquid-drag ${className ?? ""}`}
      style={rootStyle}
      role="region"
      aria-label={`${currentSlide.title} category showcase`}
      tabIndex={keyboard ? 0 : -1}
      onKeyDown={handleKeyDown}
      data-ready={webglReady}
    >
      <div
        aria-hidden="true"
        className="liquid-drag__fallback"
        style={{
          backgroundColor: currentSlide.background,
          backgroundImage: `url("${currentSlide.image}")`,
        }}
      />
      <canvas
        ref={canvasRef}
        className="liquid-drag__canvas"
        aria-hidden="true"
        style={{ touchAction: "pan-y pinch-zoom" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={(event) => finishPointer(event, true)}
      />
      <div className="liquid-drag__shade" aria-hidden="true" />
      <p className="liquid-drag__title" style={{ color: currentSlide.color }} aria-live="polite">
        {currentSlide.title}
      </p>
      {showArrows && slides.length > 1 && (
        <div className="liquid-drag__arrows">
          <button
            type="button"
            aria-label="Previous category"
            disabled={!loop && displayIndex === 0}
            onClick={() => requestIndex(displayIndex - 1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next category"
            disabled={!loop && displayIndex === slides.length - 1}
            onClick={() => requestIndex(displayIndex + 1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}