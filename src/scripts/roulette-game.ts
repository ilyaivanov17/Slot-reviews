import * as THREE from 'three';

type BetKind = 'straight' | 'red' | 'black' | 'even' | 'odd' | 'low' | 'high' | 'dozen' | 'column';
type Bet = { kind: BetKind; selection: string; amount: number };
type SpinMotion = {
  startedAt: number;
  duration: number;
  startWheel: number;
  wheelDelta: number;
  startBall: number;
  ballDelta: number;
  finalBall: number;
  winningIndex: number;
};
type Result = { number: number; colour: 'red' | 'black' | 'green' };

const root = document.querySelector<HTMLElement>('[data-roulette-game]');

if (root) {
  const isGerman = root.dataset.locale === 'de';
  const WHEEL_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const TAU = Math.PI * 2;
  const POCKET_ANGLE = TAU / 37;
  const betBoard = root.querySelector<HTMLElement>('[data-bet-board]')?.parentElement;
  const stage = root.querySelector<HTMLElement>('[data-roulette-stage]');
  const fallback = root.querySelector<HTMLElement>('[data-roulette-fallback]');
  const loader = root.querySelector<HTMLElement>('[data-roulette-loader]');
  const spinButton = root.querySelector<HTMLButtonElement>('[data-spin]');
  const clearButton = root.querySelector<HTMLButtonElement>('[data-clear-bets]');
  const balanceNodes = root.querySelectorAll<HTMLElement>('[data-balance], [data-balance-side]');
  const totalBetNode = root.querySelector<HTMLElement>('[data-total-bet]');
  const lastWinNode = root.querySelector<HTMLElement>('[data-last-win]');
  const resultNumberNode = root.querySelector<HTMLElement>('[data-result-number]');
  const resultLabelNode = root.querySelector<HTMLElement>('[data-result-label]');
  const resultDetailNode = root.querySelector<HTMLElement>('[data-result-detail]');
  const wheelStateNode = root.querySelector<HTMLElement>('[data-wheel-state]');
  const selectedChipLabel = root.querySelector<HTMLElement>('[data-selected-chip-label]');
  const betCountNode = root.querySelector<HTMLElement>('[data-bet-count]');
  const slipEmptyNode = root.querySelector<HTMLElement>('[data-slip-empty]');
  const slipListNode = root.querySelector<HTMLElement>('[data-slip-list]');
  const slipTotalNode = root.querySelector<HTMLElement>('[data-slip-total]');
  const historyNode = root.querySelector<HTMLElement>('[data-history]');
  const soundToggle = root.querySelector<HTMLButtonElement>('[data-sound-toggle]');
  const soundLabel = root.querySelector<HTMLElement>('[data-sound-label]');
  const chipSelector = root.querySelector<HTMLElement>('[data-chip-selector]');

  if (stage && spinButton && clearButton && totalBetNode && resultNumberNode && resultLabelNode && resultDetailNode && wheelStateNode && slipListNode && slipTotalNode && historyNode) {
    let balance = 1000;
    let selectedChip = 5;
    let lastPayout = 0;
    let spinning = false;
    let soundEnabled = false;
    let audioContext: AudioContext | null = null;
    const bets = new Map<string, Bet>();
    const history: Result[] = [];
    let motion: SpinMotion | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let wheel: THREE.Group | null = null;
    let ball: THREE.Mesh | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const money = (value: number) => '€' + Math.round(value).toLocaleString(isGerman ? 'de-DE' : 'en-US');
    const colourOf = (number: number): Result['colour'] => number === 0 ? 'green' : RED_NUMBERS.has(number) ? 'red' : 'black';
    const positiveAngle = (angle: number) => ((angle % TAU) + TAU) % TAU;
    const randomInt = (max: number) => {
      if (window.crypto?.getRandomValues) {
        const limit = Math.floor(0x100000000 / max) * max;
        const sample = new Uint32Array(1);
        do window.crypto.getRandomValues(sample); while (sample[0] >= limit);
        return sample[0] % max;
      }
      return Math.floor(Math.random() * max);
    };

    const updateBalance = () => {
      balanceNodes.forEach((node) => { node.textContent = money(balance); });
    };

    const totalStake = () => Array.from(bets.values()).reduce((sum, bet) => sum + bet.amount, 0);

    const betLabel = (bet: Bet) => {
      if (bet.kind === 'straight') return (isGerman ? 'ZAHL ' : 'NUMBER ') + bet.selection;
      if (bet.kind === 'dozen') return isGerman ? bet.selection + '. DUTZEND' : bet.selection + (bet.selection === '1' ? 'ST' : bet.selection === '2' ? 'ND' : 'RD') + ' DOZEN';
      if (bet.kind === 'column') return (isGerman ? 'KOLONNE ' : 'COLUMN ') + bet.selection;
      return (isGerman ? { red: 'ROT', black: 'SCHWARZ', even: 'GERADE', odd: 'UNGERADE', low: '1 — 18', high: '19 — 36' } : { red: 'RED', black: 'BLACK', even: 'EVEN', odd: 'ODD', low: '1 — 18', high: '19 — 36' })[bet.kind] ?? bet.kind.toUpperCase();
    };

    const renderBetOnButton = (button: HTMLElement, bet: Bet | undefined) => {
      const stack = button.querySelector<HTMLElement>('[data-chip-stack]');
      if (!stack) return;
      stack.replaceChildren();
      button.classList.toggle('has-bet', Boolean(bet));
      if (bet) {
        const chip = document.createElement('span');
        chip.className = 'roulette-table-chip';
        chip.textContent = String(bet.amount);
        stack.append(chip);
      }
    };

    const refreshBets = () => {
      const stake = totalStake();
      totalBetNode.textContent = money(stake);
      if (slipTotalNode) slipTotalNode.textContent = money(stake);
      if (betCountNode) betCountNode.textContent = bets.size + (isGerman ? (bets.size === 1 ? ' WETTE' : ' WETTEN') : (bets.size === 1 ? ' BET' : ' BETS'));
      if (slipEmptyNode) slipEmptyNode.hidden = bets.size > 0;
      slipListNode.replaceChildren();

      Array.from(bets.entries()).forEach(([key, bet]) => {
        const row = document.createElement('div');
        row.className = 'roulette-slip-row';
        const label = document.createElement('span');
        label.textContent = betLabel(bet);
        const amount = document.createElement('b');
        amount.textContent = money(bet.amount);
        row.append(label, amount);
        slipListNode.append(row);
        root.querySelectorAll<HTMLElement>('[data-kind][data-selection]').forEach((button) => {
          if (button.dataset.kind + ':' + button.dataset.selection === key) renderBetOnButton(button, bet);
        });
      });

      root.querySelectorAll<HTMLElement>('[data-kind][data-selection]').forEach((button) => {
        const key = button.dataset.kind + ':' + button.dataset.selection;
        if (!bets.has(key)) renderBetOnButton(button, undefined);
      });
      clearButton.disabled = spinning || bets.size === 0;
      updateBalance();
    };

    const setStatus = (label: string, detail: string, state: string) => {
      resultLabelNode.textContent = label;
      resultDetailNode.textContent = detail;
      const stateIndicator = document.createElement('i');
      wheelStateNode.replaceChildren(stateIndicator, document.createTextNode(` ${state}`));
      wheelStateNode.classList.toggle('is-spinning', state === (isGerman ? 'DREHT' : 'SPINNING'));
    };

    const unlockAudio = () => {
      if (!audioContext) {
        const AudioContextConstructor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioContextConstructor) audioContext = new AudioContextConstructor();
      }
      if (audioContext?.state === 'suspended') void audioContext.resume();
    };

    const tone = (frequency: number, duration: number, type: OscillatorType, volume: number) => {
      if (!soundEnabled || !audioContext) return;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      gain.gain.setValueAtTime(volume, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    };

    const tickSound = () => {
      tone(760, 0.035, 'sine', 0.025);
      window.setTimeout(() => tone(540, 0.045, 'sine', 0.018), 42);
    };

    const clearPlacedBets = () => {
      if (spinning || bets.size === 0) return;
      balance += totalStake();
      bets.clear();
      refreshBets();
      setStatus(isGerman ? 'EINSÄTZE GELÖSCHT' : 'BETS CLEARED', isGerman ? 'Ihre virtuellen Jetons wurden zurückgegeben' : 'Your virtual chips have been returned', isGerman ? 'BEREIT' : 'READY');
    };

    const addBet = (button: HTMLButtonElement) => {
      if (spinning) return;
      const kind = button.dataset.kind as BetKind | undefined;
      const selection = button.dataset.selection;
      if (!kind || !selection || !['straight', 'red', 'black', 'even', 'odd', 'low', 'high', 'dozen', 'column'].includes(kind)) return;
      if (balance < selectedChip) {
        setStatus(isGerman ? 'GUTHABEN REICHT NICHT' : 'INSUFFICIENT BALANCE', isGerman ? 'Wählen Sie einen kleineren Jeton oder löschen Sie Ihre Einsätze' : 'Choose a smaller chip or clear your bets', isGerman ? 'NIEDRIGES GUTHABEN' : 'LOW BALANCE');
        return;
      }
      const key = kind + ':' + selection;
      const existing = bets.get(key);
      bets.set(key, { kind, selection, amount: (existing?.amount ?? 0) + selectedChip });
      balance -= selectedChip;
      tickSound();
      refreshBets();
      setStatus(isGerman ? 'EINSATZ PLATZIERT' : 'BET PLACED', betLabel(bets.get(key) as Bet) + ' · ' + money(bets.get(key)?.amount ?? 0), isGerman ? 'EINSÄTZE' : 'BETTING');
    };

    const qualifies = (bet: Bet, number: number) => {
      switch (bet.kind) {
        case 'straight': return number === Number(bet.selection);
        case 'red': return number > 0 && RED_NUMBERS.has(number);
        case 'black': return number > 0 && !RED_NUMBERS.has(number);
        case 'even': return number > 0 && number % 2 === 0;
        case 'odd': return number > 0 && number % 2 === 1;
        case 'low': return number >= 1 && number <= 18;
        case 'high': return number >= 19 && number <= 36;
        case 'dozen': return number > 0 && Math.ceil(number / 12) === Number(bet.selection);
        case 'column': return number > 0 && ((number - 1) % 3) + 1 === Number(bet.selection);
        default: return false;
      }
    };

    const payoutFor = (bet: Bet) => bet.kind === 'straight' ? 36 : bet.kind === 'dozen' || bet.kind === 'column' ? 3 : 2;

    const drawHistory = () => {
      historyNode.replaceChildren();
      if (!history.length) {
        const empty = document.createElement('span');
        empty.className = 'roulette-history-empty';
        empty.textContent = isGerman ? 'DIE ERSTE RUNDE WARTET AUF SIE' : 'THE FIRST SPIN IS YOURS';
        historyNode.append(empty);
        return;
      }
      history.forEach((item) => {
        const pill = document.createElement('span');
        pill.className = 'roulette-history-number ' + item.colour;
        pill.textContent = String(item.number);
        pill.title = item.number + ' · ' + (isGerman ? ({ red: 'ROT', black: 'SCHWARZ', green: 'GRÜN' } as Record<string, string>)[item.colour] : item.colour.toUpperCase());
        historyNode.append(pill);
      });
    };

    const finishSpin = (winningIndex: number) => {
      const hadBets = bets.size > 0;
      const number = WHEEL_ORDER[winningIndex];
      const resultColour = colourOf(number);
      const result: Result = { number, colour: resultColour };
      const payout = Array.from(bets.values()).reduce((sum, bet) => sum + (qualifies(bet, number) ? bet.amount * payoutFor(bet) : 0), 0);
      lastPayout = payout;
      balance += payout;
      bets.clear();
      spinning = false;
      motion = null;
      if (lastWinNode) lastWinNode.textContent = money(lastPayout);
      resultNumberNode.textContent = String(number);
      resultNumberNode.dataset.colour = resultColour;
      resultNumberNode.classList.remove('is-red', 'is-black', 'is-green');
      resultNumberNode.classList.add('is-' + resultColour);
      history.unshift(result);
      history.splice(10);
      drawHistory();
      refreshBets();
      if (payout > 0) {
        setStatus(isGerman ? 'GEWINNZAHL' : 'WINNING NUMBER', (isGerman ? 'Sie erhalten ' : 'You receive ') + money(payout) + (isGerman ? ' in virtuellen Credits' : ' in virtual credits'), isGerman ? 'ERGEBNIS' : 'RESULT');
        tone(880, 0.22, 'sine', 0.05);
        window.setTimeout(() => tone(1175, 0.32, 'sine', 0.035), 130);
        root.classList.add('roulette-has-win');
        window.setTimeout(() => root.classList.remove('roulette-has-win'), 1600);
      } else {
        setStatus(isGerman ? 'GEWINNZAHL' : 'WINNING NUMBER', hadBets ? (isGerman ? 'Diesmal hat keine Ihrer Positionen gewonnen' : 'No winning positions this round') : (isGerman ? 'Setzen Sie für die nächste Runde' : 'Place a bet for the next spin'), isGerman ? 'ERGEBNIS' : 'RESULT');
        tone(330, 0.2, 'triangle', 0.025);
      }
      spinButton.disabled = false;
      spinButton.classList.remove('is-spinning');
    };

    const startSpin = () => {
      if (spinning) return;
      unlockAudio();
      const winningIndex = randomInt(WHEEL_ORDER.length);
      spinning = true;
      spinButton.disabled = true;
      spinButton.classList.add('is-spinning');
      clearButton.disabled = true;
      if (resultNumberNode) {
        resultNumberNode.textContent = '·';
        resultNumberNode.dataset.colour = '';
        resultNumberNode.classList.remove('is-red', 'is-black', 'is-green');
      }
      setStatus(isGerman ? 'DAS RAD DREHT SICH' : 'THE WHEEL IS IN MOTION', isGerman ? 'Die Kugel läuft entgegen der Drehrichtung des Rades' : 'The ball is travelling against the wheel', isGerman ? 'DREHT' : 'SPINNING');
      tone(120, 0.28, 'sawtooth', 0.018);

      if (!wheel || !ball) {
        const fallbackWheel = root.querySelector<HTMLElement>('.roulette-fallback-wheel');
        fallbackWheel?.classList.remove('is-spinning');
        if (fallbackWheel) {
          void fallbackWheel.offsetWidth;
          fallbackWheel.classList.add('is-spinning');
        }
        window.setTimeout(() => {
          fallbackWheel?.classList.remove('is-spinning');
          finishSpin(winningIndex);
        }, 1700);
        return;
      }

      const currentWheel = wheel.rotation.y;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const wheelTravel = TAU * (9.5 + Math.random() * 1.7);
      const wheelDelta = direction * wheelTravel;
      const startBall = Math.atan2(-ball.position.z, ball.position.x);
      const finalWheel = currentWheel + wheelDelta;
      const finalBall = finalWheel + winningIndex * POCKET_ANGLE;
      const offset = positiveAngle(finalBall - startBall);
      const turns = 10 + randomInt(3);
      const ballDelta = direction > 0 ? offset - TAU * turns : offset + TAU * turns;
      motion = {
        startedAt: performance.now(),
        duration: 6.9,
        startWheel: currentWheel,
        wheelDelta,
        startBall,
        ballDelta,
        finalBall,
        winningIndex
      };
    };

    const canvasTexture = (text: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const context = canvas.getContext('2d');
      if (!context) return new THREE.CanvasTexture(canvas);
      context.clearRect(0, 0, 256, 256);
      const gradient = context.createRadialGradient(128, 128, 8, 128, 128, 125);
      gradient.addColorStop(0, 'rgba(26,32,25,0.94)');
      gradient.addColorStop(1, 'rgba(7,10,8,0.84)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(128, 128, 116, 0, TAU);
      context.fill();
      context.strokeStyle = 'rgba(220,184,111,0.7)';
      context.lineWidth = 5;
      context.beginPath();
      context.arc(128, 128, 106, 0, TAU);
      context.stroke();
      context.fillStyle = text === '0' ? '#b9e2a1' : '#f4dfb7';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = 'bold 94px Georgia, serif';
      context.shadowColor = 'rgba(255,205,120,0.65)';
      context.shadowBlur = 12;
      context.fillText(text, 128, 132);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      return texture;
    };

    const woodTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const context = canvas.getContext('2d');
      const texture = new THREE.CanvasTexture(canvas);
      if (!context) return texture;
      const base = context.createLinearGradient(0, 0, 512, 512);
      base.addColorStop(0, '#6d3219');
      base.addColorStop(0.45, '#2a110c');
      base.addColorStop(1, '#8b4723');
      context.fillStyle = base;
      context.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 220; i += 1) {
        const y = Math.random() * 512;
        context.strokeStyle = i % 4 === 0 ? 'rgba(224,157,83,0.10)' : 'rgba(8,3,2,0.13)';
        context.lineWidth = 1 + Math.random() * 4;
        context.beginPath();
        context.moveTo(0, y);
        context.bezierCurveTo(130, y - 24 + Math.random() * 48, 365, y - 18 + Math.random() * 36, 512, y + Math.random() * 10);
        context.stroke();
      }
      for (let i = 0; i < 1400; i += 1) {
        const alpha = Math.random() * 0.10;
        context.fillStyle = 'rgba(245,190,124,' + alpha + ')';
        context.fillRect(Math.random() * 512, Math.random() * 512, 1, 1);
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 4;
      return texture;
    };

    const createWheelScene = (): THREE.WebGLRenderer | null => {
      try {
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x070a08);
        scene.fog = new THREE.Fog(0x070a08, 15, 28);
        camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
        camera.position.set(0, 10.4, 12.2);
        camera.lookAt(0, 0.05, 0);

        const activeRenderer = new THREE.WebGLRenderer({
          antialias: window.devicePixelRatio <= 1.5,
          alpha: false,
          powerPreference: 'high-performance'
        });
        renderer = activeRenderer;
        activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.55));
        activeRenderer.shadowMap.enabled = true;
        activeRenderer.shadowMap.type = THREE.PCFShadowMap;
        activeRenderer.outputColorSpace = THREE.SRGBColorSpace;
        activeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        activeRenderer.toneMappingExposure = 1.15;
        activeRenderer.domElement.className = 'roulette-three-canvas';
        activeRenderer.domElement.setAttribute('aria-label', (isGerman ? 'Interaktives dreidimensionales europäisches Roulette-Rad' : 'Interactive three-dimensional European roulette wheel'));
        stage.insertBefore(activeRenderer.domElement, stage.firstChild);

        const hemisphere = new THREE.HemisphereLight(0xffe9c7, 0x102019, 2.05);
        scene.add(hemisphere);

        const keyLight = new THREE.DirectionalLight(0xffdfae, 4.3);
        keyLight.position.set(-5, 10, 7);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.left = -7;
        keyLight.shadow.camera.right = 7;
        keyLight.shadow.camera.top = 7;
        keyLight.shadow.camera.bottom = -7;
        scene.add(keyLight);

        const fillLight = new THREE.PointLight(0x7da98e, 35, 22, 2);
        fillLight.position.set(5, 4, -5);
        scene.add(fillLight);
        const goldLight = new THREE.PointLight(0xf3ba72, 26, 16, 2);
        goldLight.position.set(-5, 3, -2);
        scene.add(goldLight);
        const redLight = new THREE.PointLight(0x7b2020, 14, 13, 2);
        redLight.position.set(4, 1.8, 5);
        scene.add(redLight);

        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(50, 50),
          new THREE.MeshStandardMaterial({ color: 0x070a08, roughness: 0.88, metalness: 0.05 })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -0.48;
        floor.receiveShadow = true;
        scene.add(floor);

        wheel = new THREE.Group();
        wheel.name = 'European roulette wheel — 37 individual pockets';
        scene.add(wheel);

        const gold = new THREE.MeshPhysicalMaterial({ color: 0xcda45c, metalness: 0.94, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.13 });
        const paleGold = new THREE.MeshPhysicalMaterial({ color: 0xf0d49a, metalness: 0.88, roughness: 0.19, clearcoat: 1 });
        const darkMetal = new THREE.MeshStandardMaterial({ color: 0x171c18, metalness: 0.82, roughness: 0.27 });
        const lacquer = new THREE.MeshPhysicalMaterial({ color: 0x10251b, metalness: 0.44, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1 });
        const wood = new THREE.MeshPhysicalMaterial({ map: woodTexture(), roughness: 0.31, metalness: 0.12, clearcoat: 0.72, clearcoatRoughness: 0.24 });
        const redPocket = new THREE.MeshPhysicalMaterial({ color: 0x901c1d, metalness: 0.32, roughness: 0.24, clearcoat: 0.88 });
        const blackPocket = new THREE.MeshPhysicalMaterial({ color: 0x101713, metalness: 0.36, roughness: 0.23, clearcoat: 0.9 });
        const greenPocket = new THREE.MeshPhysicalMaterial({ color: 0x08713d, metalness: 0.3, roughness: 0.23, clearcoat: 0.9 });

        const cylinder = (radius: number, height: number, material: THREE.Material, y: number, segments = 128) => {
          const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, segments), material);
          mesh.position.y = y;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          wheel?.add(mesh);
          return mesh;
        };
        const torus = (radius: number, tube: number, material: THREE.Material, y: number) => {
          const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 160), material);
          mesh.rotation.x = Math.PI / 2;
          mesh.position.y = y;
          mesh.castShadow = true;
          wheel?.add(mesh);
          return mesh;
        };

        cylinder(4.34, 0.34, darkMetal, -0.12);
        cylinder(4.25, 0.25, wood, 0.05);
        cylinder(4.10, 0.08, gold, 0.215);
        cylinder(4.00, 0.09, wood, 0.27);
        cylinder(3.82, 0.08, lacquer, 0.325);
        torus(4.31, 0.055, paleGold, 0.075);
        torus(4.12, 0.032, gold, 0.255);
        torus(3.92, 0.052, paleGold, 0.375);
        torus(3.66, 0.052, gold, 0.35);
        torus(2.78, 0.06, paleGold, 0.34);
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
          const pocket = new THREE.Mesh(pocketShape(3.58, 2.80, start, end), material);
          pocket.position.y = 0.35;
          pocket.castShadow = true;
          pocket.receiveShadow = true;
          wheel?.add(pocket);

          const separator = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.085, 0.78), paleGold);
          separator.position.set(Math.cos(start) * 3.19, 0.43, -Math.sin(start) * 3.19);
          separator.rotation.y = start + Math.PI / 2;
          separator.castShadow = true;
          wheel?.add(separator);

          const label = new THREE.Sprite(new THREE.SpriteMaterial({
            map: canvasTexture(String(number)),
            transparent: true,
            depthWrite: false,
            toneMapped: false
          }));
          label.position.set(Math.cos(centre) * 3.18, 0.485, -Math.sin(centre) * 3.18);
          label.scale.set(0.29, 0.29, 1);
          wheel?.add(label);
        });

        cylinder(2.72, 0.16, darkMetal, 0.34);
        cylinder(2.59, 0.12, lacquer, 0.46);
        torus(2.64, 0.045, gold, 0.53);
        cylinder(2.36, 0.10, gold, 0.52);
        cylinder(2.27, 0.10, lacquer, 0.59);
        torus(2.20, 0.035, paleGold, 0.65);

        for (let i = 0; i < 12; i += 1) {
          const angle = (i / 12) * TAU;
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.52), paleGold);
          spoke.position.set(Math.cos(angle) * 1.92, 0.66, -Math.sin(angle) * 1.92);
          spoke.rotation.y = angle;
          wheel.add(spoke);
        }

        cylinder(1.60, 0.18, darkMetal, 0.66);
        cylinder(1.48, 0.18, gold, 0.78);
        cylinder(1.39, 0.15, lacquer, 0.88);
        torus(1.33, 0.045, paleGold, 0.97);
        cylinder(0.88, 0.17, gold, 0.99);
        cylinder(0.79, 0.15, darkMetal, 1.10);
        torus(0.74, 0.035, paleGold, 1.19);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.43, 64), gold);
        crown.position.y = 1.38;
        crown.castShadow = true;
        wheel.add(crown);
        cylinder(0.28, 0.12, paleGold, 1.62);
        const spindle = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xf3d6a0, metalness: 0.97, roughness: 0.14, clearcoat: 1 }));
        spindle.position.y = 1.72;
        spindle.castShadow = true;
        wheel.add(spindle);

        for (let i = 0; i < 8; i += 1) {
          const angle = (i / 8) * TAU;
          const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), paleGold);
          jewel.position.set(Math.cos(angle) * 2.02, 0.69, -Math.sin(angle) * 2.02);
          wheel.add(jewel);
        }

        const ballMaterial = new THREE.MeshPhysicalMaterial({ color: 0xf6f0e1, metalness: 0.76, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
        ball = new THREE.Mesh(new THREE.SphereGeometry(0.105, 32, 24), ballMaterial);
        ball.position.set(Math.cos(-0.7) * 3.9, 0.55, -Math.sin(-0.7) * 3.9);
        ball.castShadow = true;
        ball.receiveShadow = true;
        scene.add(ball);

        const ballShadow = new THREE.Mesh(
          new THREE.CircleGeometry(0.19, 32),
          new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false })
        );
        ballShadow.rotation.x = -Math.PI / 2;
        ball.add(ballShadow);
        ballShadow.position.set(0.035, -0.09, 0.035);

        updateStageSize();
        fallback?.classList.add('is-hidden');
        if (loader) loader.hidden = true;
        return activeRenderer;
      } catch (error) {
        console.error('Roulette WebGL initialisation failed:', error);
        resizeObserver?.disconnect();
        renderer?.dispose();
        renderer = null;
        wheel = null;
        ball = null;
        stage.classList.add('roulette-webgl-fallback');
        if (fallback) {
          fallback.querySelector('.roulette-fallback-caption b')!.textContent = isGerman ? 'EUROPÄISCHES ROULETTE' : 'EUROPEAN ROULETTE';
          fallback.querySelector('.roulette-fallback-caption small')!.textContent = isGerman ? '3D-ANSICHT NICHT VERFÜGBAR · 2D-TISCH AKTIV' : '3D VIEW UNAVAILABLE · 2D TABLE ACTIVE';
        }
        if (loader) loader.hidden = true;
        return null;
      }
    };

    const updateStageSize = () => {
      if (!stage || !renderer || !camera) return;
      const width = Math.max(1, stage.clientWidth);
      const height = Math.max(1, stage.clientHeight);
      camera.aspect = width / height;
      camera.position.set(0, width < 560 ? 11.7 : 10.4, width < 560 ? 13.6 : 12.2);
      camera.lookAt(0, 0.05, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const animateScene = (time: number) => {
      if (motion && wheel && ball) {
        const progress = Math.min(1, Math.max(0, (time - motion.startedAt) / (motion.duration * 1000)));
        const eased = 1 - Math.pow(1 - progress, 3.15);
        wheel.rotation.y = motion.startWheel + motion.wheelDelta * eased;

        const wobbleStart = Math.max(0, (progress - 0.72) / 0.28);
        const wobble = Math.sin(progress * TAU * 15) * 0.11 * wobbleStart * (1 - wobbleStart);
        const ballAngle = motion.startBall + motion.ballDelta * eased + wobble;
        const dropProgress = Math.min(1, Math.max(0, (progress - 0.67) / 0.33));
        const dropEase = dropProgress * dropProgress * (3 - 2 * dropProgress);
        const radius = 3.91 - dropEase * 0.58;
        const bounceEnvelope = Math.max(0, 1 - Math.abs((progress - 0.88) / 0.12));
        const bounce = Math.abs(Math.sin(progress * TAU * 8)) * 0.105 * bounceEnvelope;
        const height = 0.55 + dropEase * 0.01 + bounce;
        ball.position.set(Math.cos(ballAngle) * radius, height, -Math.sin(ballAngle) * radius);
        ball.rotation.x += 0.12;
        ball.rotation.z += 0.16;

        if (progress >= 1) {
          wheel.rotation.y = motion.startWheel + motion.wheelDelta;
          ball.position.set(Math.cos(motion.finalBall) * 3.31, 0.56, -Math.sin(motion.finalBall) * 3.31);
          finishSpin(motion.winningIndex);
        }
      }
      if (renderer && scene && camera) renderer.render(scene, camera);
      else if (!renderer && motion && time - motion.startedAt > motion.duration * 1000) finishSpin(motion.winningIndex);
    };

    spinButton.addEventListener('click', startSpin);
    clearButton.addEventListener('click', clearPlacedBets);
    betBoard?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>('button[data-kind][data-selection]');
      if (button && root.contains(button)) addBet(button);
    });

    chipSelector?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>('[data-chip-value]');
      if (!button || spinning) return;
      const value = Number(button.dataset.chipValue);
      if (!Number.isFinite(value) || value <= 0) return;
      selectedChip = value;
      chipSelector.querySelectorAll<HTMLButtonElement>('[data-chip-value]').forEach((chip) => chip.setAttribute('aria-pressed', String(chip === button)));
      if (selectedChipLabel) selectedChipLabel.textContent = money(selectedChip);
      tickSound();
    });

    soundToggle?.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundToggle.setAttribute('aria-pressed', String(soundEnabled));
      if (soundLabel) soundLabel.textContent = soundEnabled ? 'ON' : 'OFF';
      if (soundEnabled) {
        unlockAudio();
        tone(660, 0.12, 'sine', 0.025);
      }
    });

    const activeRenderer = createWheelScene();
    if (activeRenderer && stage) {
      resizeObserver = new ResizeObserver(updateStageSize);
      resizeObserver.observe(stage);
      const render = (time: number) => animateScene(time);
      activeRenderer.setAnimationLoop(render);
    } else {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      spinButton.dataset.fallback = 'true';
      if (reducedMotion) spinButton.title = isGerman ? 'Das virtuelle Rad drehen' : 'Spin the virtual wheel';
    }

    updateBalance();
    refreshBets();
    drawHistory();

    window.addEventListener('pagehide', () => {
      resizeObserver?.disconnect();
      renderer?.setAnimationLoop(null);
      renderer?.dispose();
      scene?.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
        if (object instanceof THREE.Mesh || object instanceof THREE.Sprite) {
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material?.dispose();
        }
      });
      if (audioContext && audioContext.state !== 'closed') void audioContext.close();
    }, { once: true });
  }
}