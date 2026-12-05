import { useEffect, useRef } from 'react';

export function MoonObject({ stage }) {
  const canvas = useRef(null);
  const object = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('ResizeObserver' in window)) return;
    const node = canvas.current;
    const container = object.current;
    const sceneStage = stage.current;
    let disposed = false;
    let cleanup;

    const update = async () => {
      if (motion.matches) {
        cleanup?.();
        cleanup = undefined;
        delete container.dataset.rendered;
        return;
      }

      try {
        const { mountMoon } = await import('./MoonScene');
        if (disposed || motion.matches || cleanup) return;
        cleanup = mountMoon(node, sceneStage);
        if (cleanup) container.dataset.rendered = 'true';
      } catch {
        // The illustration stays visible when WebGL or its assets are unavailable.
      }
    };
    const onContextLost = () => {
      delete container.dataset.rendered;
    };

    motion.addEventListener('change', update);
    node.addEventListener('webglcontextlost', onContextLost);
    update();
    return () => {
      disposed = true;
      motion.removeEventListener('change', update);
      node.removeEventListener('webglcontextlost', onContextLost);
      delete container.dataset.rendered;
      cleanup?.();
    };
  }, [stage]);

  return (
    <div className="hero-moon" ref={object} aria-hidden="true">
      <div className="hero-moon-shadow" />
      <div className="moon-object"><span /><i /><b /></div>
      <canvas ref={canvas} />
    </div>
  );
}
