"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MinecraftPanorama.module.css";

const FACE_URLS = [
  "/minecraft/exact/panorama/panorama_0.png",
  "/minecraft/exact/panorama/panorama_1.png",
  "/minecraft/exact/panorama/panorama_2.png",
  "/minecraft/exact/panorama/panorama_3.png",
  "/minecraft/exact/panorama/panorama_4.png",
  "/minecraft/exact/panorama/panorama_5.png",
] as const;

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;

  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uAspect;
  uniform float uYaw;
  uniform float uPitch;
  uniform float uTanHalfFov;
  uniform sampler2D uFace0;
  uniform sampler2D uFace1;
  uniform sampler2D uFace2;
  uniform sampler2D uFace3;
  uniform sampler2D uFace4;
  uniform sampler2D uFace5;

  vec4 samplePanorama(vec3 direction) {
    vec3 magnitude = abs(direction);
    vec2 uv;

    if (magnitude.z >= magnitude.x && magnitude.z >= magnitude.y) {
      if (direction.z > 0.0) {
        uv = vec2(
          0.5 + 0.5 * direction.x / magnitude.z,
          0.5 - 0.5 * direction.y / magnitude.z
        );
        return texture2D(uFace0, uv);
      }

      uv = vec2(
        0.5 + 0.5 * direction.x / direction.z,
        0.5 - 0.5 * direction.y / magnitude.z
      );
      return texture2D(uFace2, uv);
    }

    if (magnitude.x >= magnitude.y) {
      if (direction.x > 0.0) {
        uv = vec2(
          0.5 - 0.5 * direction.z / magnitude.x,
          0.5 - 0.5 * direction.y / magnitude.x
        );
        return texture2D(uFace1, uv);
      }

      uv = vec2(
        0.5 + 0.5 * direction.z / magnitude.x,
        0.5 - 0.5 * direction.y / magnitude.x
      );
      return texture2D(uFace3, uv);
    }

    if (direction.y > 0.0) {
      uv = vec2(
        0.5 + 0.5 * direction.x / magnitude.y,
        0.5 + 0.5 * direction.z / magnitude.y
      );
      return texture2D(uFace4, uv);
    }

    uv = vec2(
      0.5 + 0.5 * direction.x / magnitude.y,
      0.5 - 0.5 * direction.z / magnitude.y
    );
    return texture2D(uFace5, uv);
  }

  void main() {
    vec2 screen = vUv * 2.0 - 1.0;
    vec3 ray = normalize(vec3(
      screen.x * uAspect * uTanHalfFov,
      screen.y * uTanHalfFov,
      1.0
    ));

    float cosYaw = cos(uYaw);
    float sinYaw = sin(uYaw);
    ray = vec3(
      cosYaw * ray.x + sinYaw * ray.z,
      ray.y,
      -sinYaw * ray.x + cosYaw * ray.z
    );

    float cosPitch = cos(uPitch);
    float sinPitch = sin(uPitch);
    ray = vec3(
      ray.x,
      cosPitch * ray.y - sinPitch * ray.z,
      sinPitch * ray.y + cosPitch * ray.z
    );

    gl_FragColor = samplePanorama(normalize(ray));
  }
`;

const FIELD_OF_VIEW = 85 * Math.PI / 180;
const INITIAL_YAW = 0.045;
const INITIAL_PITCH = -0.07;
const ROTATION_SPEED = Math.PI * 2 / 180_000;
const MAX_DEVICE_PIXEL_RATIO = 2;

export type MinecraftPanoramaProps = {
  paused?: boolean;
  className?: string;
};

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load panorama face: ${source}`));
    image.src = source;
  });
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create a WebGL shader.");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    throw new Error("Could not compile the panorama shader.");
  }

  return shader;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();

  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    throw new Error("Could not create the panorama shader program.");
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    throw new Error("Could not link the panorama shader program.");
  }

  return program;
}

export function MinecraftPanorama({
  paused = false,
  className = "",
}: MinecraftPanoramaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const wakeRendererRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    wakeRendererRef.current?.();
  }, [paused]);

  useEffect(() => {
    const canvasNode = canvasRef.current;
    if (!canvasNode) return;
    const canvas: HTMLCanvasElement = canvasNode;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const contextAttributes: WebGLContextAttributes = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    };

    let gl = canvas.getContext("webgl", contextAttributes);
    let program: WebGLProgram | null = null;
    let vertexBuffer: WebGLBuffer | null = null;
    let textures: WebGLTexture[] = [];
    let animationFrame = 0;
    let disposed = false;
    let contextLost = false;
    let rendererReady = false;
    let generation = 0;
    let yaw = INITIAL_YAW;
    let motionElapsed = 0;
    let lastFrameTime = 0;
    let cachedImages: HTMLImageElement[] | null = null;

    let positionLocation = -1;
    let aspectLocation: WebGLUniformLocation | null = null;
    let yawLocation: WebGLUniformLocation | null = null;
    let pitchLocation: WebGLUniformLocation | null = null;
    let fovLocation: WebGLUniformLocation | null = null;

    function disposeResources() {
      rendererReady = false;
      if (!gl || gl.isContextLost()) return;

      textures.forEach((texture) => gl?.deleteTexture(texture));
      textures = [];
      if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
      if (program) gl.deleteProgram(program);
      vertexBuffer = null;
      program = null;
    }

    function syncCanvasSize() {
      if (!gl) return false;

      const bounds = canvas.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return false;

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        MAX_DEVICE_PIXEL_RATIO,
      );
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      return true;
    }

    function draw() {
      if (
        !gl ||
        !program ||
        !rendererReady ||
        contextLost ||
        !syncCanvasSize()
      ) return;

      gl.useProgram(program);
      gl.uniform1f(aspectLocation, canvas.width / canvas.height);
      gl.uniform1f(yawLocation, yaw);
      gl.uniform1f(
        pitchLocation,
        INITIAL_PITCH + Math.sin(motionElapsed / 15_000) * 0.014,
      );
      gl.uniform1f(fovLocation, Math.tan(FIELD_OF_VIEW / 2));
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function scheduleFrame() {
      if (!animationFrame && !disposed && !contextLost && rendererReady) {
        animationFrame = window.requestAnimationFrame(renderFrame);
      }
    }

    function renderFrame(time: number) {
      animationFrame = 0;
      if (disposed || contextLost || !rendererReady) return;

      const animated = !pausedRef.current && !motionQuery.matches;
      if (!lastFrameTime) lastFrameTime = time;
      const delta = Math.min(Math.max(time - lastFrameTime, 0), 50);
      lastFrameTime = time;

      if (animated) {
        yaw = (yaw + delta * ROTATION_SPEED) % (Math.PI * 2);
        motionElapsed += delta;
      }

      draw();
      if (animated) scheduleFrame();
    }

    function wakeRenderer() {
      lastFrameTime = performance.now();
      scheduleFrame();
    }

    async function initialiseRenderer() {
      const currentGeneration = ++generation;
      setReady(false);
      disposeResources();

      if (!gl || gl.isContextLost()) return;

      try {
        const images = cachedImages ?? await Promise.all(FACE_URLS.map(loadImage));
        if (disposed || contextLost || currentGeneration !== generation) return;
        cachedImages = images;

        const activeGl = gl;
        if (!activeGl || activeGl.isContextLost()) return;
        const activeProgram = createProgram(activeGl);
        program = activeProgram;
        vertexBuffer = activeGl.createBuffer();
        if (!vertexBuffer) throw new Error("Could not create a panorama vertex buffer.");

        activeGl.useProgram(activeProgram);
        activeGl.bindBuffer(activeGl.ARRAY_BUFFER, vertexBuffer);
        activeGl.bufferData(
          activeGl.ARRAY_BUFFER,
          new Float32Array([
            -1, -1,
             1, -1,
            -1,  1,
            -1,  1,
             1, -1,
             1,  1,
          ]),
          activeGl.STATIC_DRAW,
        );

        positionLocation = activeGl.getAttribLocation(activeProgram, "aPosition");
        aspectLocation = activeGl.getUniformLocation(activeProgram, "uAspect");
        yawLocation = activeGl.getUniformLocation(activeProgram, "uYaw");
        pitchLocation = activeGl.getUniformLocation(activeProgram, "uPitch");
        fovLocation = activeGl.getUniformLocation(activeProgram, "uTanHalfFov");

        activeGl.enableVertexAttribArray(positionLocation);
        activeGl.vertexAttribPointer(positionLocation, 2, activeGl.FLOAT, false, 0, 0);
        activeGl.disable(activeGl.BLEND);
        activeGl.disable(activeGl.CULL_FACE);
        activeGl.disable(activeGl.DEPTH_TEST);

        textures = images.map((image, index) => {
          const texture = activeGl.createTexture();
          if (!texture) throw new Error("Could not create a panorama texture.");

          activeGl.activeTexture(activeGl.TEXTURE0 + index);
          activeGl.bindTexture(activeGl.TEXTURE_2D, texture);
          activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MIN_FILTER, activeGl.LINEAR);
          activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MAG_FILTER, activeGl.LINEAR);
          activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_WRAP_S, activeGl.CLAMP_TO_EDGE);
          activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_WRAP_T, activeGl.CLAMP_TO_EDGE);
          activeGl.texImage2D(
            activeGl.TEXTURE_2D,
            0,
            activeGl.RGB,
            activeGl.RGB,
            activeGl.UNSIGNED_BYTE,
            image,
          );
          activeGl.uniform1i(
            activeGl.getUniformLocation(activeProgram, `uFace${index}`),
            index,
          );
          return texture;
        });

        rendererReady = true;
        draw();
        if (!disposed) setReady(true);
        wakeRenderer();
      } catch {
        disposeResources();
        if (!disposed) setReady(false);
      }
    }

    function handleResize() {
      wakeRenderer();
    }

    function handleMotionPreferenceChange() {
      wakeRenderer();
    }

    function handleContextLost(event: Event) {
      event.preventDefault();
      contextLost = true;
      generation += 1;
      rendererReady = false;
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      setReady(false);
    }

    function handleContextRestored() {
      contextLost = false;
      gl = canvas.getContext("webgl", contextAttributes);
      void initialiseRenderer();
    }

    wakeRendererRef.current = wakeRenderer;
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionPreferenceChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);
    void initialiseRenderer();

    return () => {
      disposed = true;
      generation += 1;
      wakeRendererRef.current = null;
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionPreferenceChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      disposeResources();
    };
  }, []);

  const rootClassName = className ? `${styles.root} ${className}` : styles.root;

  return (
    <div
      className={rootClassName}
      data-ready={ready ? "true" : "false"}
      aria-hidden="true"
    >
      <div className={styles.fallback} />
      <canvas className={styles.canvas} ref={canvasRef} />
    </div>
  );
}
