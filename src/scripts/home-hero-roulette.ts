import * as THREE from 'three';

const host = document.querySelector<HTMLElement>('[data-home-roulette]');

if (host) {
  const TAU = Math.PI * 2;
  const WHEEL_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const POCKET_ANGLE = TAU / WHEEL_ORDER.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.PerspectiveCamera | null = null;
  let rotor: THREE.Group | null = null;
  let ball: THREE.Mesh | null = null;
  let resizeObserver: ResizeObserver | null = null;
  let intersectionObserver: IntersectionObserver | null = null;
  let environmentTexture: THREE.CanvasTexture | null = null;
  let shadowTexture: THREE.CanvasTexture | null = null;
  let visible = true;
  let pageVisible = !document.hidden;
  let loopRunning = false;
  let disposed = false;
  let elapsed = 0;
  let lastFrame = 0;

  const makeCanvasTexture = (draw: (context: CanvasRenderingContext2D, size: number) => void, size: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer?.capabilities.getMaxAnisotropy() ?? 1;
    if (context) draw(context, size);
    return texture;
  };

  const createNumberTexture = (number: number) => makeCanvasTexture((context, size) => {
    const centre = size / 2;
    const gradient = context.createRadialGradient(centre, centre * 0.82, size * 0.08, centre, centre, size * 0.48);
    gradient.addColorStop(0, 'rgba(35,29,19,0.96)');
    gradient.addColorStop(1, 'rgba(6,10,7,0.9)');
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(centre, centre, size * 0.46, 0, TAU);
    context.fill();
    context.strokeStyle = 'rgba(226,193,126,0.9)';
    context.lineWidth = size * 0.018;
    context.beginPath();
    context.arc(centre, centre, size * 0.415, 0, TAU);
    context.stroke();
    context.fillStyle = number === 0 ? '#c6e0a8' : '#f8e8c8';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = '600 ' + Math.round(size * 0.37) + 'px Georgia, serif';
    context.shadowColor = 'rgba(255,211,141,0.5)';
    context.shadowBlur = size * 0.035;
    context.fillText(String(number), centre, centre + size * 0.012);
  }, 256);

  const createWoodTexture = () => makeCanvasTexture((context, size) => {
    const base = context.createLinearGradient(0, 0, size, size);
    base.addColorStop(0, '#5d2b18');
    base.addColorStop(0.3, '#24100b');
    base.addColorStop(0.68, '#3b1b10');
    base.addColorStop(1, '#7a3e20');
    context.fillStyle = base;
    context.fillRect(0, 0, size, size);

    for (let index = 0; index < 180; index += 1) {
      const y = Math.random() * size;
      context.strokeStyle = index % 5 === 0 ? 'rgba(225,165,100,0.12)' : 'rgba(7,3,2,0.16)';
      context.lineWidth = 1 + Math.random() * 3;
      context.beginPath();
      context.moveTo(0, y);
      context.bezierCurveTo(size * 0.28, y - 24 + Math.random() * 48, size * 0.68, y - 20 + Math.random() * 40, size, y + Math.random() * 12);
      context.stroke();
    }
    for (let index = 0; index < 950; index += 1) {
      context.fillStyle = 'rgba(245,190,124,' + (Math.random() * 0.09) + ')';
      context.fillRect(Math.random() * size, Math.random() * size, 1, 1);
    }
  }, 512);

  const createEnvironmentTexture = () => makeCanvasTexture((context, size) => {
    const height = size / 2;
    const base = context.createLinearGradient(0, 0, 0, height);
    base.addColorStop(0, '#171c19');
    base.addColorStop(0.42, '#5a4932');
    base.addColorStop(0.7, '#1b241e');
    base.addColorStop(1, '#090d0a');
    context.fillStyle = base;
    context.fillRect(0, 0, size, height);

    const softboxes = [
      { x: 0.12, y: 0.28, w: 0.075, h: 0.31, a: 0.48 },
      { x: 0.34, y: 0.22, w: 0.11, h: 0.36, a: 0.24 },
      { x: 0.63, y: 0.25, w: 0.07, h: 0.28, a: 0.34 },
      { x: 0.86, y: 0.3, w: 0.09, h: 0.34, a: 0.38 }
    ];
    softboxes.forEach(({ x, y, w, h, a }) => {
      const glow = context.createRadialGradient(size * x, height * y, 1, size * x, height * y, size * w * 2.2);
      glow.addColorStop(0, 'rgba(255,225,174,' + a + ')');
      glow.addColorStop(0.35, 'rgba(223,179,110,' + (a * 0.36) + ')');
      glow.addColorStop(1, 'rgba(223,179,110,0)');
      context.fillStyle = glow;
      context.fillRect(size * (x - w * 2.2), 0, size * w * 4.4, height);
      context.fillStyle = 'rgba(255,235,195,' + (a * 0.72) + ')';
      context.fillRect(size * x, height * (y - h / 2), size * w, height * h);
    });

    const lowerGlow = context.createLinearGradient(0, height * 0.55, 0, height);
    lowerGlow.addColorStop(0, 'rgba(173,117,53,0)');
    lowerGlow.addColorStop(1, 'rgba(173,117,53,0.2)');
    context.fillStyle = lowerGlow;
    context.fillRect(0, height * 0.55, size, height * 0.45);
  }, 1024);

  const createGroundShadow = () => makeCanvasTexture((context, size) => {
    const gradient = context.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.49);
    gradient.addColorStop(0, 'rgba(0,0,0,0.66)');
    gradient.addColorStop(0.42, 'rgba(0,0,0,0.32)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }, 256);

  const createScene = () => {
    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(37, 1, 0.1, 80);
      camera.position.set(0, 10.2, 13.1);
      camera.lookAt(0, 0.12, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: window.devicePixelRatio <= 1.5,
        alpha: true,
        powerPreference: 'high-performance'
      });
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.6));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = 'home-roulette-canvas';
      renderer.domElement.setAttribute('role', 'img');
      renderer.domElement.setAttribute('aria-label', 'Three-dimensional European roulette wheel with 37 individual numbered pockets');
      host.insertBefore(renderer.domElement, host.firstChild);

      environmentTexture = createEnvironmentTexture();
      environmentTexture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = environmentTexture;

      const hemisphere = new THREE.HemisphereLight(0xffedcf, 0x101a13, 1.75);
      scene.add(hemisphere);

      const keyLight = new THREE.DirectionalLight(0xffdfad, 3.5);
      keyLight.position.set(-5.5, 10, 7);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.00018;
      scene.add(keyLight);

      const fillLight = new THREE.PointLight(0x8eb69a, 24, 23, 2);
      fillLight.position.set(5.2, 4.5, -5.2);
      scene.add(fillLight);
      const goldLight = new THREE.PointLight(0xf4c17c, 22, 17, 2);
      goldLight.position.set(-5, 3.5, -2);
      scene.add(goldLight);
      const burgundyLight = new THREE.PointLight(0x8b3032, 10, 12, 2);
      burgundyLight.position.set(4, 1.8, 5);
      scene.add(burgundyLight);

      shadowTexture = createGroundShadow();
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(10.8, 10.8),
        new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, opacity: 0.72, toneMapped: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = -0.43;
      scene.add(shadow);

      rotor = new THREE.Group();
      rotor.name = 'Premium European roulette wheel with 37 pockets';
      scene.add(rotor);

      const gold = new THREE.MeshPhysicalMaterial({
        color: 0xcba45f, metalness: 0.96, roughness: 0.19,
        clearcoat: 1, clearcoatRoughness: 0.11, envMapIntensity: 1.25
      });
      const paleGold = new THREE.MeshPhysicalMaterial({
        color: 0xf1d49a, metalness: 0.91, roughness: 0.17,
        clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.35
      });
      const darkMetal = new THREE.MeshPhysicalMaterial({
        color: 0x171b17, metalness: 0.88, roughness: 0.25,
        clearcoat: 0.65, clearcoatRoughness: 0.2, envMapIntensity: 0.9
      });
      const lacquer = new THREE.MeshPhysicalMaterial({
        color: 0x102319, metalness: 0.34, roughness: 0.17,
        clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1
      });
      const wood = new THREE.MeshPhysicalMaterial({
        map: createWoodTexture(), roughness: 0.29, metalness: 0.1,
        clearcoat: 0.78, clearcoatRoughness: 0.2, envMapIntensity: 0.7
      });
      const redPocket = new THREE.MeshPhysicalMaterial({ color: 0x901f22, metalness: 0.25, roughness: 0.25, clearcoat: 0.92 });
      const blackPocket = new THREE.MeshPhysicalMaterial({ color: 0x101612, metalness: 0.32, roughness: 0.24, clearcoat: 0.92 });
      const greenPocket = new THREE.MeshPhysicalMaterial({ color: 0x08713d, metalness: 0.25, roughness: 0.24, clearcoat: 0.92 });

      const cylinder = (radius: number, height: number, material: THREE.Material, y: number, segments = 160) => {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, segments), material);
        mesh.position.y = y;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        rotor?.add(mesh);
        return mesh;
      };

      const torus = (radius: number, tube: number, material: THREE.Material, y: number, radialSegments = 14) => {
        const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, radialSegments, 192), material);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.y = y;
        mesh.castShadow = true;
        rotor?.add(mesh);
        return mesh;
      };

      // The stepped timber base gives the wheel a real edge profile instead of a flat disc.
      cylinder(4.34, 0.34, darkMetal, -0.12);
      cylinder(4.27, 0.25, wood, 0.05);
      cylinder(4.12, 0.075, gold, 0.215);
      cylinder(4.02, 0.09, wood, 0.27);
      cylinder(3.84, 0.08, lacquer, 0.325);
      torus(4.31, 0.06, paleGold, 0.075);
      torus(4.13, 0.034, gold, 0.255);
      torus(3.94, 0.055, paleGold, 0.375);
      torus(3.67, 0.052, gold, 0.35);
      torus(2.78, 0.062, paleGold, 0.34);
      torus(3.82, 0.024, darkMetal, 0.39);

      const pocketShape = (outerRadius: number, innerRadius: number, start: number, end: number) => {
        const shape = new THREE.Shape();
        shape.moveTo(Math.cos(start) * outerRadius, Math.sin(start) * outerRadius);
        shape.absarc(0, 0, outerRadius, start, end, false);
        shape.lineTo(Math.cos(end) * innerRadius, Math.sin(end) * innerRadius);
        shape.absarc(0, 0, innerRadius, end, start, true);
        shape.closePath();
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: 0.105,
          bevelEnabled: true,
          bevelSegments: 2,
          bevelSize: 0.008,
          bevelThickness: 0.006,
          curveSegments: 5
        });
        geometry.rotateX(-Math.PI / 2);
        return geometry;
      };

      WHEEL_ORDER.forEach((number, index) => {
        const centre = index * POCKET_ANGLE;
        const start = centre - POCKET_ANGLE / 2;
        const end = centre + POCKET_ANGLE / 2;
        const material = number === 0 ? greenPocket : RED_NUMBERS.has(number) ? redPocket : blackPocket;
        const pocket = new THREE.Mesh(pocketShape(3.58, 2.8, start, end), material);
        pocket.position.y = 0.35;
        pocket.castShadow = true;
        pocket.receiveShadow = true;
        rotor?.add(pocket);

        const separator = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.085, 0.78), paleGold);
        separator.position.set(Math.cos(start) * 3.19, 0.43, -Math.sin(start) * 3.19);
        separator.rotation.y = start + Math.PI / 2;
        separator.castShadow = true;
        rotor?.add(separator);

        const label = new THREE.Sprite(new THREE.SpriteMaterial({
          map: createNumberTexture(number),
          transparent: true,
          depthWrite: false,
          toneMapped: false
        }));
        label.position.set(Math.cos(centre) * 3.18, 0.485, -Math.sin(centre) * 3.18);
        label.scale.set(0.29, 0.29, 1);
        rotor?.add(label);
      });

      // Layered bowl, radial spokes and a turned central spindle.
      cylinder(2.72, 0.16, darkMetal, 0.34);
      cylinder(2.59, 0.12, lacquer, 0.46);
      torus(2.64, 0.045, gold, 0.53);
      cylinder(2.36, 0.1, gold, 0.52);
      cylinder(2.27, 0.1, lacquer, 0.59);
      torus(2.2, 0.035, paleGold, 0.65);

      for (let index = 0; index < 12; index += 1) {
        const angle = (index / 12) * TAU;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.52), paleGold);
        spoke.position.set(Math.cos(angle) * 1.92, 0.66, -Math.sin(angle) * 1.92);
        spoke.rotation.y = angle;
        spoke.castShadow = true;
        rotor.add(spoke);
      }

      cylinder(1.6, 0.18, darkMetal, 0.66);
      cylinder(1.48, 0.18, gold, 0.78);
      cylinder(1.39, 0.15, lacquer, 0.88);
      torus(1.33, 0.045, paleGold, 0.97);
      cylinder(0.88, 0.17, gold, 0.99);
      cylinder(0.79, 0.15, darkMetal, 1.1);
      torus(0.74, 0.035, paleGold, 1.19);

      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.43, 64), gold);
      crown.position.y = 1.38;
      crown.castShadow = true;
      rotor.add(crown);
      cylinder(0.28, 0.12, paleGold, 1.62);
      const spindle = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 32, 24),
        new THREE.MeshPhysicalMaterial({ color: 0xf3d6a0, metalness: 0.96, roughness: 0.13, clearcoat: 1, envMapIntensity: 1.4 })
      );
      spindle.position.y = 1.72;
      spindle.castShadow = true;
      rotor.add(spindle);

      for (let index = 0; index < 8; index += 1) {
        const angle = (index / 8) * TAU;
        const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), paleGold);
        jewel.position.set(Math.cos(angle) * 2.02, 0.69, -Math.sin(angle) * 2.02);
        rotor.add(jewel);
      }

      const ballMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xfaf8f1, metalness: 0.035, roughness: 0.065,
        clearcoat: 1, clearcoatRoughness: 0.025, envMapIntensity: 1.5
      });
      ball = new THREE.Mesh(new THREE.SphereGeometry(0.105, 40, 32), ballMaterial);
      ball.position.set(Math.cos(-0.7) * 3.92, 0.58, -Math.sin(-0.7) * 3.92);
      ball.castShadow = true;
      ball.receiveShadow = true;
      scene.add(ball);

      const ballShadow = new THREE.Mesh(
        new THREE.CircleGeometry(0.18, 32),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false })
      );
      ballShadow.rotation.x = -Math.PI / 2;
      ballShadow.position.set(0.025, -0.09, 0.025);
      ball.add(ballShadow);

      const centerCamera = () => {
        if (!renderer || !camera) return;
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(1, host.clientHeight);
        camera.aspect = width / height;
        const compact = width < 560;
        camera.position.set(0, compact ? 11.8 : 10.2, compact ? 13.9 : 13.1);
        camera.lookAt(0, 0.18, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };

      centerCamera();
      host.classList.add('is-webgl');
      return true;
    } catch (error) {
      console.warn('Homepage roulette WebGL is unavailable; using the static wheel.', error);
      dispose();
      return false;
    }
  };

  const renderFrame = (time: number) => {
    if (!renderer || !scene || !camera || !rotor || !ball || disposed) return;
    const delta = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
    lastFrame = time;
    elapsed += delta;

    rotor.rotation.y = elapsed * 0.045;
    const ballAngle = -0.7 - elapsed * 0.31;
    const ballRadius = 3.92;
    ball.position.set(
      Math.cos(ballAngle) * ballRadius,
      0.58 + Math.sin(elapsed * 2.1) * 0.012,
      -Math.sin(ballAngle) * ballRadius
    );
    ball.rotation.x += delta * 1.7;
    ball.rotation.z += delta * 2.1;
    renderer.render(scene, camera);
  };

  const syncAnimation = () => {
    if (!renderer || disposed) return;
    const shouldAnimate = visible && pageVisible && !reducedMotion.matches;
    if (shouldAnimate && !loopRunning) {
      lastFrame = 0;
      renderer.setAnimationLoop(renderFrame);
      loopRunning = true;
      return;
    }
    if (!shouldAnimate && loopRunning) {
      renderer.setAnimationLoop(null);
      loopRunning = false;
      lastFrame = 0;
    }
    if (reducedMotion.matches || !pageVisible || !visible) renderer.render(scene!, camera!);
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    intersectionObserver?.disconnect();
    resizeObserver?.disconnect();
    if (renderer) {
      renderer.setAnimationLoop(null);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
    }
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    reducedMotion.removeEventListener('change', syncAnimation);
    window.removeEventListener('pagehide', dispose);
    document.removeEventListener('astro:before-swap', dispose);
    loopRunning = false;

    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    scene?.traverse((object) => {
      if (object instanceof THREE.Mesh) object.geometry.dispose();
      if (object instanceof THREE.Mesh || object instanceof THREE.Sprite) {
        const objectMaterial = object.material;
        (Array.isArray(objectMaterial) ? objectMaterial : [objectMaterial]).forEach((material) => {
          if (materials.has(material)) return;
          materials.add(material);
          Object.values(material).forEach((value) => {
            if (value instanceof THREE.Texture) textures.add(value);
          });
          material.dispose();
        });
      }
    });
    if (environmentTexture) textures.add(environmentTexture);
    if (shadowTexture) textures.add(shadowTexture);
    textures.forEach((texture) => texture.dispose());
    renderer?.dispose();
    renderer?.domElement.remove();
    renderer = null;
    scene = null;
    camera = null;
    rotor = null;
    ball = null;
    environmentTexture = null;
    shadowTexture = null;
    host.classList.remove('is-webgl');
  };

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    dispose();
  };

  const handleVisibilityChange = () => {
    pageVisible = !document.hidden;
    syncAnimation();
  };

  if (createScene() && renderer && scene && camera) {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);

    resizeObserver = new ResizeObserver(() => {
      if (!renderer || !camera) return;
      const nextWidth = Math.max(1, host.clientWidth);
      const nextHeight = Math.max(1, host.clientHeight);
      camera.aspect = nextWidth / nextHeight;
      const compact = nextWidth < 560;
      camera.position.set(0, compact ? 11.8 : 10.2, compact ? 13.9 : 13.1);
      camera.lookAt(0, 0.18, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight, false);
      if (!loopRunning) renderer.render(scene!, camera);
    });
    resizeObserver.observe(host);

    intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }, { threshold: 0.05 });
    intersectionObserver.observe(host);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotion.addEventListener('change', syncAnimation);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    window.addEventListener('pagehide', dispose, { once: true });
    document.addEventListener('astro:before-swap', dispose, { once: true });
    syncAnimation();
  }
}
