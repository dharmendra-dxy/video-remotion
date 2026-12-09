import { useThree } from "@react-three/fiber";
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import * as THREE from "three";
import { TRUETYM_COLORS } from "../theme";

/**
 * Deterministically updates the R3F camera position and target before
 * @remotion/three's ManualFrameRenderer calls advance().
 */
export const CameraRig: React.FC<{
  readonly position: readonly [number, number, number];
  readonly lookAt?: readonly [number, number, number];
  readonly fov?: number;
}> = ({ position, lookAt = [0, 0, 0], fov = 38 }) => {
  const { camera } = useThree();
  const [px, py, pz] = position;
  const [lx, ly, lz] = lookAt;

  useLayoutEffect(() => {
    camera.position.set(px, py, pz);
    camera.lookAt(lx, ly, lz);
    if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
  }, [camera, px, py, pz, lx, ly, lz, fov]);

  return null;
};

/**
 * Loads a staticFile image as a Three.js Texture while blocking Remotion render
 * via delayRender until the texture is ready.
 */
export const useStaticTexture = (path: string): THREE.Texture | null => {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const { advance } = useThree();

  useEffect(() => {
    const handle = delayRender(`Loading 3D texture: ${path}`);
    let disposed = false;
    const loader = new THREE.TextureLoader();

    loader.load(
      staticFile(path),
      (loaded) => {
        if (disposed) {
          loaded.dispose();
          continueRender(handle);
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 4;
        loaded.needsUpdate = true;
        setTexture(loaded);
        continueRender(handle);
      },
      undefined,
      () => {
        continueRender(handle);
      },
    );

    return () => {
      disposed = true;
      setTexture((prev) => {
        prev?.dispose();
        return null;
      });
    };
  }, [path]);

  useLayoutEffect(() => {
    if (texture) {
      advance(performance.now());
    }
  }, [texture, advance]);

  return texture;
};

/**
 * Creates a rounded rectangle ExtrudeGeometry centered at [0, 0, 0].
 */
export const useRoundedBoxGeometry = (
  width: number,
  height: number,
  depth: number,
  radius = 0.14,
  bevelSize = 0.02,
): THREE.ExtrudeGeometry => {
  return useMemo(() => {
    const r = Math.min(radius, width * 0.45, height * 0.45);
    const hw = width / 2;
    const hh = height / 2;
    const safeBevel = Math.min(bevelSize, depth * 0.22);

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    shape.lineTo(hw, hh - r);
    shape.quadraticCurveTo(hw, hh, hw - r, hh);
    shape.lineTo(-hw + r, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    shape.lineTo(-hw, -hh + r);
    shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, depth - safeBevel * 2),
      bevelEnabled: safeBevel > 0,
      bevelSegments: 3,
      steps: 1,
      bevelSize: safeBevel,
      bevelThickness: safeBevel,
      curveSegments: 10,
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }, [width, height, depth, radius, bevelSize]);
};

export const RoundedBox3D: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly depth: number;
  readonly radius?: number;
  readonly bevelSize?: number;
  readonly color?: string;
  readonly roughness?: number;
  readonly metalness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly opacity?: number;
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number | readonly [number, number, number];
  readonly castShadow?: boolean;
  readonly receiveShadow?: boolean;
  readonly children?: React.ReactNode;
}> = ({
  width,
  height,
  depth,
  radius = 0.14,
  bevelSize = 0.02,
  color = TRUETYM_COLORS.white,
  roughness = 0.35,
  metalness = 0.06,
  emissive = "#000000",
  emissiveIntensity = 0,
  opacity = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  castShadow = true,
  receiveShadow = true,
  children,
}) => {
  const geometry = useRoundedBoxGeometry(width, height, depth, radius, bevelSize);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geometry} castShadow={castShadow} receiveShadow={receiveShadow}>
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      {children}
    </group>
  );
};

/**
 * Draws a crisp 2D canvas into a Three.js CanvasTexture, ensuring Manrope font readiness.
 */
export const useCanvasTexture = (
  pixelWidth: number,
  pixelHeight: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  deps: React.DependencyList,
): THREE.CanvasTexture => {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [pixelWidth, pixelHeight]);

  useLayoutEffect(() => {
    const canvas = texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }
    ctx.clearRect(0, 0, pixelWidth, pixelHeight);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    draw(ctx, pixelWidth, pixelHeight);
    texture.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture, pixelWidth, pixelHeight, ...deps]);

  useEffect(() => {
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        const canvas = texture.image as HTMLCanvasElement;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, pixelWidth, pixelHeight);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        draw(ctx, pixelWidth, pixelHeight);
        texture.needsUpdate = true;
      });
    }
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture, pixelWidth, pixelHeight]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
};

/**
 * Helper to draw a rounded rectangle path on a 2D canvas context.
 */
export const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

/**
 * Reusable 3D card slab with a sharp CanvasTexture face on front (and optional back).
 */
export const TexturedCard3D: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly depth?: number;
  readonly radius?: number;
  readonly chassisColor?: string;
  readonly pixelWidth?: number;
  readonly pixelHeight?: number;
  readonly draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  readonly deps: React.DependencyList;
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number | readonly [number, number, number];
  readonly opacity?: number;
}> = ({
  width,
  height,
  depth = 0.14,
  radius = 0.18,
  chassisColor = TRUETYM_COLORS.white,
  pixelWidth = 768,
  pixelHeight = 512,
  draw,
  deps,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 1,
}) => {
  const tex = useCanvasTexture(pixelWidth, pixelHeight, draw, deps);
  const faceW = width - 0.08;
  const faceH = height - 0.08;

  return (
    <RoundedBox3D
      width={width}
      height={height}
      depth={depth}
      radius={radius}
      color={chassisColor}
      opacity={opacity}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      <mesh position={[0, 0, depth / 2 + 0.004]}>
        <planeGeometry args={[faceW, faceH]} />
        <meshBasicMaterial map={tex} transparent opacity={opacity} />
      </mesh>
    </RoundedBox3D>
  );
};

/**
 * Consistent 3-point lighting for TrueTym 3D scenes.
 */
export const StudioLights: React.FC<{
  readonly dark?: boolean;
}> = ({ dark = false }) => {
  return (
    <>
      <ambientLight intensity={dark ? 0.55 : 0.72} />
      <hemisphereLight
        args={[
          dark ? "#A7F3D0" : "#FFFFFF",
          dark ? "#123526" : "#CFE8DA",
          dark ? 0.55 : 0.65,
        ]}
      />
      <directionalLight
        position={[7, 10, 8]}
        intensity={dark ? 1.3 : 1.15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight
        position={[-6, 4, 5]}
        intensity={dark ? 0.5 : 0.45}
        color={dark ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emeraldLight}
      />
    </>
  );
};

/**
 * Stylized 3D Employee / Manager Avatar matching TrueTym's character palette.
 */
export const Avatar3D: React.FC<{
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number;
  readonly shirtColor?: string;
  readonly hairColor?: string;
  readonly skinColor?: string;
  readonly status?: "neutral" | "green" | "amber";
  readonly showCheck?: boolean;
  readonly showWarn?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  shirtColor = TRUETYM_COLORS.emerald,
  hairColor = TRUETYM_COLORS.forestDeep,
  skinColor = "#F5C6A5",
  status = "neutral",
  showCheck = false,
  showWarn = false,
}) => {
  const ringColor =
    status === "green"
      ? TRUETYM_COLORS.emerald
      : status === "amber"
        ? TRUETYM_COLORS.amberWarn
        : "#CBD5E1";

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Base status disc */}
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[0.36, 0.48, 32]} />
        <meshStandardMaterial
          color={ringColor}
          emissive={status === "neutral" ? "#000000" : ringColor}
          emissiveIntensity={status === "neutral" ? 0 : 0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Torso */}
      <mesh position={[0, -0.22, 0]} castShadow>
        <capsuleGeometry args={[0.24, 0.3, 8, 16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.45} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={skinColor} roughness={0.5} />
      </mesh>

      {/* Hair cap */}
      <mesh position={[0, 0.34, -0.02]} castShadow>
        <sphereGeometry args={[0.23, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color={hairColor} roughness={0.6} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.07, 0.25, 0.19]}>
        <sphereGeometry args={[0.024, 12, 12]} />
        <meshStandardMaterial color={TRUETYM_COLORS.ink} />
      </mesh>
      <mesh position={[0.07, 0.25, 0.19]}>
        <sphereGeometry args={[0.024, 12, 12]} />
        <meshStandardMaterial color={TRUETYM_COLORS.ink} />
      </mesh>

      {/* Optional floating 3D checkmark or warning badge */}
      {showCheck && (
        <group position={[0.32, 0.42, 0.15]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 20]} />
            <meshStandardMaterial
              color={TRUETYM_COLORS.lime}
              emissive={TRUETYM_COLORS.lime}
              emissiveIntensity={0.25}
            />
          </mesh>
          <mesh position={[-0.02, 0, 0.04]} rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.04, 0.09, 0.03]} />
            <meshStandardMaterial color={TRUETYM_COLORS.forestDeep} />
          </mesh>
          <mesh position={[0.03, 0.02, 0.04]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.04, 0.14, 0.03]} />
            <meshStandardMaterial color={TRUETYM_COLORS.forestDeep} />
          </mesh>
        </group>
      )}

      {showWarn && (
        <group position={[0.32, 0.45, 0.15]}>
          <mesh castShadow>
            <coneGeometry args={[0.14, 0.24, 3]} />
            <meshStandardMaterial
              color={TRUETYM_COLORS.amberWarn}
              emissive={TRUETYM_COLORS.amberWarn}
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
