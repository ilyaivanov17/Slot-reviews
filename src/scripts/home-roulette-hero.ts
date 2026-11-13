import type { Material, Texture } from 'three';

const mount = document.querySelector<HTMLElement>('.home-roulette-3d');
const canvas = mount?.querySelector<HTMLCanvasElement>('.home-roulette-canvas');
const motionToggle = document.querySelector<HTMLButtonElement>('.home-roulette-motion-toggle');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const deviceHints = navigator as Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};
const prefersConservativeRender = deviceHints.connection?.saveData === true || (deviceHints.deviceMemory !== undefined && deviceHints.deviceMemory <= 2);
const supportsWebGL = typeof WebGLRenderingContext !== 'undefined' || typeof WebGL2RenderingContext !== 'undefined';

const showStaticFallback = () => {
  if (!mount) return;
  mount.dataset.sceneReady = 'fallback';
  mount.dataset.rouletteMode = 'static';
  mount.dataset.motionState = 'static';
  mount.classList.add('home-roulette-fallback');
  mount.setAttribute('aria-label', mount.dataset.fallbackLabel ?? 'Static decorative illustration of a European single-zero roulette wheel');
  if (motionToggle) motionToggle.hidden = true;
};

if (mount && canvas && !mount.dataset.sceneReady) {
  if (!supportsWebGL) {
    showStaticFallback();
  } else {
    let started = false;
    let lazyObserver: IntersectionObserver | null = null;

    const startScene = async () => {
      if (started || !mount.isConnected) return;
      started = true;
      mount.dataset.sceneReady = 'loading';
      try {
        const THREE = await import('three');
        if (!mount.isConnected) return;
        let userPaused = false;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, -6.55, 8.9);
        camera.lookAt(0, 0, 0.15);
        
        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance'
        });
        const pixelRatioLimit = prefersConservativeRender ? 1 : (mount.clientWidth < 500 ? 1.25 : 1.7);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelRatioLimit));
        // Never let a cleared WebGL canvas paint an opaque rectangle over the hero.
        renderer.setClearColor(0x000000, 0);
        canvas.style.backgroundColor = 'transparent';
        canvas.style.opacity = '1';
        // Use stable, broad lighting and no moving shadow map: thin metallic edges
        // should not sparkle or shimmer while the wheel rotates.
        renderer.shadowMap.enabled = false;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.04;

        scene.add(new THREE.HemisphereLight(0xffe9d2, 0x24180f, 1.0));
        const key = new THREE.DirectionalLight(0xffe2ad, 2.15);
        key.position.set(-4, 5, 9);
        key.castShadow = false;
        scene.add(key);
        
        const wheel = new THREE.Group();
        wheel.rotation.x = -0.16;
        wheel.rotation.z = 0;
        scene.add(wheel);
        
        // Satin brass and lacquered wood keep the premium look without mirror-like glints.
        const gold = new THREE.MeshStandardMaterial({ color: 0xc69a58, metalness: 0.58, roughness: 0.48 });
        const brightGold = new THREE.MeshStandardMaterial({ color: 0xe4c58a, metalness: 0.64, roughness: 0.42 });
        const darkGold = new THREE.MeshStandardMaterial({ color: 0x493019, metalness: 0.48, roughness: 0.52 });
        const mahogany = new THREE.MeshStandardMaterial({ color: 0x24130d, metalness: 0.12, roughness: 0.52 });
        const black = new THREE.MeshStandardMaterial({ color: 0x111713, metalness: 0.18, roughness: 0.48 });
        const red = new THREE.MeshStandardMaterial({ color: 0x9f2428, metalness: 0.12, roughness: 0.48 });
        const green = new THREE.MeshStandardMaterial({ color: 0x08713d, metalness: 0.15, roughness: 0.46 });
        
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.08, 3.19, 0.68, 160, 1), mahogany);
        plinth.rotation.x = Math.PI / 2;
        plinth.position.z = -0.27;
        plinth.castShadow = true;
        plinth.receiveShadow = true;
        wheel.add(plinth);
        
        const lowerBand = new THREE.Mesh(new THREE.CylinderGeometry(3.13, 3.18, 0.09, 160), darkGold);
        lowerBand.rotation.x = Math.PI / 2;
        lowerBand.position.z = -0.58;
        lowerBand.castShadow = true;
        wheel.add(lowerBand);
        
        const body = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.12, 0.52, 160, 1), darkGold);
        body.rotation.x = Math.PI / 2;
        body.position.z = -0.02;
        body.castShadow = true;
        body.receiveShadow = true;
        wheel.add(body);
        
        // A polished lower brass pinstripe makes the wheel's physical thickness legible.
        torus(3.13, 0.035, -0.53, brightGold, 160);
        
        function torus(radius: number, tube: number, z: number, material: Material, radialSegments = 128) {
          const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, radialSegments), material);
          mesh.position.z = z;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          wheel.add(mesh);
          return mesh;
        }
        
        torus(3.0, 0.105, 0.23, gold);
        torus(2.88, 0.035, 0.305, brightGold);
        torus(2.67, 0.055, 0.245, darkGold);
        torus(2.56, 0.028, 0.31, brightGold);
        torus(1.48, 0.075, 0.29, gold);
        torus(1.39, 0.025, 0.36, brightGold);
        
        // Individually modelled numbered pockets, separated by raised brass dividers.
        const numbers = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
        const reds = new Set([32,19,21,25,34,27,36,30,23,5,16,1,14,9,18,7,12,3]);
        const step = Math.PI * 2 / 37;
        // The zero pocket sits at 12 o'clock; subsequent pockets proceed clockwise.
        const start = Math.PI / 2;
        
        numbers.forEach((number, index) => {
          const angle = start - index * step;
          const shape = new THREE.Shape();
          const inner = 1.52, outer = 2.59, half = step * 0.475;
          shape.moveTo(inner * Math.cos(-half), inner * Math.sin(-half));
          shape.lineTo(outer * Math.cos(-half), outer * Math.sin(-half));
          shape.absarc(0, 0, outer, -half, half, false);
          shape.lineTo(inner * Math.cos(half), inner * Math.sin(half));
          shape.absarc(0, 0, inner, half, -half, true);
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 0.13,
            bevelEnabled: true,
            bevelSegments: 2,
            bevelSize: 0.018,
            bevelThickness: 0.025,
            curveSegments: 3
          });
          const material = number === 0 ? green : reds.has(number) ? red : black;
          const pocket = new THREE.Mesh(geometry, material);
          pocket.rotation.z = angle;
          pocket.position.z = 0.29;
          pocket.castShadow = true;
          pocket.receiveShadow = true;
          wheel.add(pocket);
        
          const divider = new THREE.Mesh(
            new THREE.BoxGeometry(0.035, 1.08, 0.11),
            brightGold
          );
          divider.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0.39);
          divider.rotation.z = angle + Math.PI / 2;
          divider.castShadow = true;
          wheel.add(divider);
        
          const labelCanvas = document.createElement('canvas');
          labelCanvas.width = 128;
          labelCanvas.height = 160;
          const ctx = labelCanvas.getContext('2d');
          if (!ctx) throw new Error('Canvas 2D context is unavailable');
          ctx.clearRect(0, 0, 128, 160);
          ctx.fillStyle = number === 0 ? '#e7f4d8' : '#fff0d3';
          ctx.font = 'bold 76px Georgia';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = '#000';
          ctx.shadowBlur = 8;
          ctx.fillText(String(number), 64, 80);
          const texture = new THREE.CanvasTexture(labelCanvas);
          texture.colorSpace = THREE.SRGBColorSpace;
          const label = new THREE.Mesh(
            new THREE.PlaneGeometry(0.28, 0.36),
            new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false })
          );
          const radius = 2.28;
          label.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.455);
          label.rotation.z = angle + Math.PI / 2;
          wheel.add(label);
        });
        
        // Layered central spindle and sculpted brass hub.
        const hubBase = new THREE.Mesh(new THREE.CylinderGeometry(1.34, 1.43, 0.22, 96), darkGold);
        hubBase.rotation.x = Math.PI / 2;
        hubBase.position.z = 0.37;
        hubBase.castShadow = true;
        wheel.add(hubBase);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.28, 0.19, 96), gold);
        hub.rotation.x = Math.PI / 2;
        hub.position.z = 0.49;
        hub.castShadow = true;
        wheel.add(hub);
        torus(1.13, 0.045, 0.61, brightGold, 96);
        torus(0.96, 0.025, 0.615, darkGold, 96);
        
        const center = new THREE.Mesh(
          new THREE.CylinderGeometry(0.82, 0.91, 0.19, 96),
          new THREE.MeshStandardMaterial({ color: 0x17251a, metalness: 0.34, roughness: 0.48 })
        );
        center.rotation.x = Math.PI / 2;
        center.position.z = 0.57;
        center.castShadow = true;
        wheel.add(center);
        
        const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.12, 80), brightGold);
        medallion.rotation.x = Math.PI / 2;
        medallion.position.z = 0.69;
        medallion.castShadow = true;
        wheel.add(medallion);
        const centerFace = new THREE.Mesh(
          new THREE.CylinderGeometry(0.48, 0.5, 0.1, 80),
          new THREE.MeshStandardMaterial({ color: 0x263a29, metalness: 0.4, roughness: 0.42 })
        );
        centerFace.rotation.x = Math.PI / 2;
        centerFace.position.z = 0.77;
        wheel.add(centerFace);
        
        // Small engraved SR medallion lettering.
        const badge = document.createElement('canvas');
        badge.width = 512; badge.height = 256;
        const badgeCtx = badge.getContext('2d');
        if (!badgeCtx) throw new Error('Canvas 2D context is unavailable');
        badgeCtx.fillStyle = '#ead19a';
        badgeCtx.font = 'bold 150px Georgia';
        badgeCtx.textAlign = 'center';
        badgeCtx.textBaseline = 'middle';
        badgeCtx.fillText('SR', 256, 128);
        const badgeTexture = new THREE.CanvasTexture(badge);
        badgeTexture.colorSpace = THREE.SRGBColorSpace;
        const badgeMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.68, 0.34),
          new THREE.MeshBasicMaterial({ map: badgeTexture, transparent: true })
        );
        badgeMesh.position.z = 0.835;
        wheel.add(badgeMesh);
        
        // Ivory ball with a real specular highlight and a subtle gold track.
        const ballTrack = new THREE.Mesh(new THREE.TorusGeometry(2.78, 0.045, 10, 128), brightGold);
        ballTrack.position.z = 0.4;
        wheel.add(ballTrack);
        const ball = new THREE.Mesh(
          new THREE.SphereGeometry(0.105, 32, 24),
          new THREE.MeshPhysicalMaterial({ color: 0xfff8e8, metalness: 0.04, roughness: 0.16, clearcoat: 0.62, clearcoatRoughness: 0.18 })
        );
        ball.position.set(0.48, 2.74, 0.52);
        ball.castShadow = true;
        // Keep the ball independent from the wheel so it can roll in the opposite direction.
        const ballOrbit = new THREE.Group();
        ballOrbit.rotation.x = -0.16;
        ballOrbit.rotation.z = -0.12;
        scene.add(ballOrbit);
        ballOrbit.add(ball);
        
        // Fixed, mounted roulette flipper: a tapered, bevelled brass pointer
        // whose tip meets the green zero pocket at 12 o'clock. It shares the
        // wheel's tilt but not its spin, so the marker remains physically aligned.
        const pointerAssembly = new THREE.Group();
        pointerAssembly.rotation.x = wheel.rotation.x;
        scene.add(pointerAssembly);
        const pointerShape = new THREE.Shape();
        pointerShape.moveTo(0, 2.50);
        pointerShape.lineTo(-0.105, 2.91);
        pointerShape.quadraticCurveTo(-0.15, 3.035, -0.085, 3.12);
        pointerShape.lineTo(0.085, 3.12);
        pointerShape.quadraticCurveTo(0.15, 3.035, 0.105, 2.91);
        pointerShape.closePath();
        const pointer = new THREE.Mesh(
          new THREE.ExtrudeGeometry(pointerShape, {
            depth: 0.105,
            bevelEnabled: true,
            bevelSegments: 3,
            bevelSize: 0.022,
            bevelThickness: 0.018,
            curveSegments: 8
          }),
          brightGold
        );
        pointer.position.z = 0.45;
        pointer.castShadow = true;
        pointerAssembly.add(pointer);

        const pointerInsetShape = new THREE.Shape();
        pointerInsetShape.moveTo(0, 2.64);
        pointerInsetShape.lineTo(-0.035, 2.96);
        pointerInsetShape.quadraticCurveTo(-0.045, 3.005, 0, 3.055);
        pointerInsetShape.quadraticCurveTo(0.045, 3.005, 0.035, 2.96);
        pointerInsetShape.closePath();
        const pointerInset = new THREE.Mesh(
          new THREE.ShapeGeometry(pointerInsetShape),
          darkGold
        );
        pointerInset.position.z = 0.57;
        pointerAssembly.add(pointerInset);

        const pointerMount = new THREE.Mesh(
          new THREE.CylinderGeometry(0.125, 0.125, 0.075, 40),
          darkGold
        );
        pointerMount.rotation.x = Math.PI / 2;
        pointerMount.position.set(0, 3.105, 0.51);
        pointerMount.castShadow = true;
        pointerAssembly.add(pointerMount);

        const pointerStud = new THREE.Mesh(
          new THREE.CylinderGeometry(0.075, 0.075, 0.035, 32),
          brightGold
        );
        pointerStud.rotation.x = Math.PI / 2;
        pointerStud.position.set(0, 3.105, 0.565);
        pointerAssembly.add(pointerStud);

        // The assembly remains in world space while the wheel turns beneath it.
        mount.dataset.pointerAlignment = 'zero';
        mount.dataset.pointerStyle = 'mounted-flipper';
        
        const floor = new THREE.Mesh(
          new THREE.CircleGeometry(3.48, 128),
          new THREE.MeshStandardMaterial({ color: 0x101a13, metalness: 0.34, roughness: 0.54 })
        );
        floor.position.z = -0.66;
        floor.receiveShadow = true;
        wheel.add(floor);
        
        const outerInlay = new THREE.Mesh(
          new THREE.TorusGeometry(3.2, 0.018, 8, 160),
          brightGold
        );
        outerInlay.position.z = -0.57;
        wheel.add(outerInlay);
        
        let reducedMotion = motionPreference.matches;
        const resize = () => {
          const width = Math.max(1, mount.clientWidth);
          const height = Math.max(1, mount.clientHeight);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(mount);
        resize();

        // Advance by frame delta rather than wall-clock elapsed time. This prevents
        // jumps after a hidden tab, off-screen pause, or user pause/resume.
        let frameId = 0;
        let lastFrameAt = 0;
        let isVisible = true;
        const canAnimate = () => !reducedMotion && !userPaused && isVisible && !document.hidden;
        const render = (timestamp: number) => {
          frameId = 0;
          if (disposed) return;
          const shouldAnimate = canAnimate();
          if (shouldAnimate) {
            const delta = lastFrameAt ? Math.min((timestamp - lastFrameAt) / 1000, 0.05) : 0;
            lastFrameAt = timestamp;
            wheel.rotation.z = (wheel.rotation.z + delta * 0.32) % (Math.PI * 2);
            ballOrbit.rotation.z = (ballOrbit.rotation.z - delta * 0.46) % (Math.PI * 2);
          }
          renderer.render(scene, camera);
          if (shouldAnimate && canAnimate()) frameId = requestAnimationFrame(render);
        };
        const stopRender = () => {
          if (frameId) cancelAnimationFrame(frameId);
          frameId = 0;
          lastFrameAt = 0;
        };
        const startRender = () => {
          if (canAnimate() && frameId === 0) {
            lastFrameAt = 0;
            frameId = requestAnimationFrame(render);
          }
        };

        const updateMotionToggle = () => {
          if (!motionToggle) return;
          motionToggle.hidden = reducedMotion;
          motionToggle.textContent = userPaused
            ? (mount.dataset.resumeLabel ?? 'Resume animation')
            : (mount.dataset.pauseLabel ?? 'Pause animation');
          mount.dataset.motionState = reducedMotion ? 'reduced' : (userPaused ? 'paused' : 'running');
          motionToggle.setAttribute('aria-pressed', String(userPaused));
          motionToggle.setAttribute('aria-label', motionToggle.textContent);
        };

        const onMotionToggle = () => {
          userPaused = !userPaused;
          updateMotionToggle();
          if (userPaused) stopRender();
          else startRender();
        };

        const onMotionPreferenceChange = () => {
          reducedMotion = motionPreference.matches;
          mount.dataset.motionState = reducedMotion ? 'reduced' : (userPaused ? 'paused' : 'running');
          updateMotionToggle();
          if (reducedMotion) {
            stopRender();
            renderer.render(scene, camera);
          } else {
            startRender();
          }
        };

        let disposed = false;
        const cleanup = () => {
          if (disposed) return;
          disposed = true;
          stopRender();
          observer.disconnect();
          visibilityObserver.disconnect();
          document.removeEventListener('visibilitychange', onDocumentVisibility);
          motionPreference.removeEventListener('change', onMotionPreferenceChange);
          motionToggle?.removeEventListener('click', onMotionToggle);
          canvas.removeEventListener('webglcontextlost', onContextLost);

          const materials = new Set<Material>();
          const textures = new Set<Texture>();
          scene.traverse((object) => {
            if (!(object instanceof THREE.Mesh)) return;
            object.geometry.dispose();
            const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
            objectMaterials.forEach((material) => {
              if (materials.has(material)) return;
              materials.add(material);
              Object.values(material).forEach((value) => {
                if (value instanceof THREE.Texture) textures.add(value);
              });
              material.dispose();
            });
          });
          textures.forEach((texture) => texture.dispose());
          renderer.dispose();
        };

        const onContextLost = (event: Event) => {
          event.preventDefault();
          cleanup();
          canvas.remove();
          mount.dataset.sceneReady = 'fallback';
          mount.dataset.rouletteMode = 'static';
          mount.dataset.motionState = 'static';
          mount.classList.add('home-roulette-fallback');
          mount.setAttribute('aria-label', mount.dataset.fallbackLabel ?? 'Static decorative illustration of a European single-zero roulette wheel');
          if (motionToggle) motionToggle.hidden = true;
        };
        const visibilityObserver = new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          if (canAnimate()) startRender();
          else stopRender();
        }, { threshold: 0.05 });
        const onDocumentVisibility = () => {
          if (document.hidden) stopRender();
          else startRender();
        };
        document.addEventListener('visibilitychange', onDocumentVisibility);
        motionPreference.addEventListener('change', onMotionPreferenceChange);
        motionToggle?.addEventListener('click', onMotionToggle);
        canvas.addEventListener('webglcontextlost', onContextLost);
        updateMotionToggle();
        renderer.render(scene, camera);
        mount.dataset.sceneReady = 'ready';
        mount.dataset.rouletteMode = '3d';
        mount.dataset.motionState = reducedMotion ? 'reduced' : 'running';
        mount.classList.remove('home-roulette-fallback');
        visibilityObserver.observe(mount);
        startRender();
        
        document.addEventListener('astro:before-swap', cleanup, { once: true });
        
      } catch (error) {
        console.warn('Homepage roulette could not initialize; using the numbered static wheel.', error);
        showStaticFallback();
      }
    };

    const scheduleScene = () => {
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(() => void startScene(), { timeout: 320 });
      } else {
        window.setTimeout(() => void startScene(), 48);
      }
    };

    if ('IntersectionObserver' in window) {
      lazyObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          lazyObserver?.disconnect();
          scheduleScene();
        }
      }, { rootMargin: '260px 0px', threshold: 0.01 });
      lazyObserver.observe(mount);
    } else {
      scheduleScene();
    }

    document.addEventListener('astro:before-swap', () => lazyObserver?.disconnect(), { once: true });
  }
}
