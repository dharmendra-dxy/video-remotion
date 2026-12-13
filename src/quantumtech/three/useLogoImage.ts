import { useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export const useStaticHtmlImage = (path: string): HTMLImageElement | null => {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const { advance } = useThree();

  useEffect(() => {
    const handle = delayRender(`Loading canvas image: ${path}`);
    let cancelled = false;
    const image = new Image();
    image.src = staticFile(path);
    image.onload = () => {
      if (!cancelled) {
        setImg(image);
      }
      continueRender(handle);
    };
    image.onerror = () => {
      continueRender(handle);
    };

    return () => {
      cancelled = true;
    };
  }, [path]);

  useLayoutEffect(() => {
    if (img) {
      advance(performance.now());
    }
  }, [img, advance]);

  return img;
};
