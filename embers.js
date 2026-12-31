const particleCounts = {
  world: { wide: 48, compact: 17 },
  hero: { wide: 62, compact: 29 }
};

function makeLight(center, middle) {
  const light = document.createElement('canvas');
  light.width = light.height = 32;
  const brush = light.getContext('2d');
  if (!brush) return null;
  const halo = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
  halo.addColorStop(0, center);
  halo.addColorStop(.2, center);
  halo.addColorStop(.37, middle);
  halo.addColorStop(1, 'transparent');
  brush.fillStyle = halo;
  brush.fillRect(0, 0, 32, 32);
  return light;
}

export function createEmbers(worldCanvas, reducedMotion) {
  const red = makeLight('#ffb6bf', '#ff385b86');
  const gold = makeLight('#fff0c6', '#ffbc4e91');
  if (!red || !gold) return { setHero() {}, setEnabled() {}, setSuper() {} };

  const compact = matchMedia('(max-width: 640px)');
  const layers = new Map();
  let heroCanvas;
  let enabled = false;
  let powered = false;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;

  function paint(delta = 0) {
    elapsed += delta;
    for (const { ctx, width, height, sparks, kind, visible } of layers.values()) {
      if (!visible || !width || !height) continue;
      ctx.clearRect(0, 0, width, height);
      const light = powered ? gold : red;
      ctx.strokeStyle = powered ? '#ffc467' : '#ff4b62';
      const count = particleCounts[kind][compact.matches ? 'compact' : 'wide'];
      for (let i = 0; i < count; i++) {
        const spark = sparks[i];
        const sway = Math.sin(elapsed * .78 + spark.phase);
        spark.y -= spark.rise * delta;
        spark.x += sway * spark.drift * delta;
        if (spark.y < -.04) {
          spark.y = 1.025;
          spark.x = Math.random();
        }
        if (spark.x < -.04) spark.x = 1.04;
        if (spark.x > 1.04) spark.x = -.04;

        const x = spark.x * width;
        const y = spark.y * height;
        const fade = Math.max(0, Math.min(spark.y * 10, (1 - spark.y) * 14, 1));
        const flicker = .82 + .18 * Math.sin(elapsed * 1.9 + spark.phase);
        const alpha = spark.brightness * fade * flicker * (spark.x < .42 ? .62 : 1);
        if (spark.radius > 5 && !compact.matches) {
          ctx.globalAlpha = alpha * .28;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 1.7 * sway, y + spark.radius * 1.25);
          ctx.stroke();
        }
        ctx.globalAlpha = alpha;
        ctx.drawImage(light, x - spark.radius, y - spark.radius, 2 * spark.radius, 2 * spark.radius);
      }
      ctx.globalAlpha = 1;
    }
  }

  function shouldAnimate() {
    return enabled && !document.hidden && !reducedMotion.matches;
  }

  function advance(time) {
    frame = 0;
    if (!shouldAnimate()) {
      previous = 0;
      return;
    }
    paint(previous ? Math.min((time - previous) / 1000, .05) : 0);
    previous = time;
    frame = requestAnimationFrame(advance);
  }

  function sync() {
    const animate = shouldAnimate();
    if (!animate) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    }
    if (!enabled) {
      for (const { ctx, width, height } of layers.values()) ctx.clearRect(0, 0, width, height);
      return;
    }
    if (!document.hidden) paint();
    if (animate && !frame) frame = requestAnimationFrame(advance);
  }

  const sizeObserver = new ResizeObserver(entries => {
    const density = Math.min(devicePixelRatio || 1, compact.matches ? 1.25 : 1.75);
    for (const { target, contentRect: { width, height } } of entries) {
      const layer = layers.get(target);
      if (!layer) continue;
      layer.width = width;
      layer.height = height;
      target.width = Math.max(1, Math.round(width * density));
      target.height = Math.max(1, Math.round(height * density));
      layer.ctx.setTransform(density, 0, 0, density, 0, 0);
    }
    sync();
  });
  const visibilityObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const layer = layers.get(target);
      if (layer) layer.visible = isIntersecting;
    }
    sync();
  });

  function attach(canvas, kind) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const sparks = Array.from({ length: particleCounts[kind].wide }, () => ({
      x: Math.random(), y: Math.random(),
      rise: .035 + Math.random() * .062,
      drift: (Math.random() - .5) * .033,
      radius: 2 + Math.random() * 5.3,
      phase: Math.random() * Math.PI * 2,
      brightness: .32 + Math.random() * .62
    }));
    layers.set(canvas, { ctx, kind, sparks, width: 0, height: 0, visible: kind === 'world' });
    sizeObserver.observe(canvas);
    if (kind === 'hero') visibilityObserver.observe(canvas);
  }

  attach(worldCanvas, 'world');
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  compact.addEventListener('change', sync);

  return {
    setHero(canvas) {
      if (heroCanvas) {
        sizeObserver.unobserve(heroCanvas);
        visibilityObserver.unobserve(heroCanvas);
        layers.delete(heroCanvas);
      }
      heroCanvas = canvas;
      if (canvas) attach(canvas, 'hero');
    },
    setEnabled(value) {
      enabled = value;
      sync();
    },
    setSuper(value) {
      powered = value;
      sync();
    }
  };
}
