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
    let delayId;
    let idleId;

    const loadScene = async () => {
      try {
        const { mountMoon } = await import('./MoonScene');
        if (disposed || motion.matches || cleanup) return;
        cleanup = mountMoon(node, sceneStage);
        if (cleanup) container.dataset.rendered = 'true';
      } catch {
        // The illustration stays visible when WebGL or its assets are unavailable.
      }
    };
    const cancelLoad = () => {
      window.removeEventListener('load', scheduleLoad);
      window.clearTimeout(delayId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      idleId = undefined;
    };
    const scheduleLoad = () => {
      const touch = window.matchMedia('(pointer: coarse)').matches;
      // The eager hero photo and booking controls get the first load.
      delayId = window.setTimeout(() => {
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(loadScene, { timeout: 2000 });
        } else {
          loadScene();
        }
      }, touch ? 800 : 120);
    };
    const update = () => {
      cancelLoad();
      if (motion.matches) {
        cleanup?.();
        cleanup = undefined;
        delete container.dataset.rendered;
      } else if (document.readyState === 'complete') {
        scheduleLoad();
      } else {
        window.addEventListener('load', scheduleLoad, { once: true });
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
      cancelLoad();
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
