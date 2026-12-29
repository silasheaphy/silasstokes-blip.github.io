/* Critters and You header: the real simulation, running live. */
(function () {
  'use strict';
  var canvas = document.querySelector('canvas.eco'), Sim = window.CrittersSim;
  if (!canvas || !Sim) return;
  var ctx = canvas.getContext('2d'), COLS = 96, ROWS = 40; // the part of the 128x72 map on show
  var sim = new Sim({ gameSpeed: 4 }); // 4 is the game's Normal speed
  var ox = Math.floor((sim.gridWidth - COLS) / 2), oy = Math.floor((sim.gridHeight - ROWS) / 2);
  var GRASS = [77, 153, 76], SHADE = [0, 65, 118, 189, 255]; // brightness by grass height
  var field = document.createElement('canvas'), fctx = field.getContext('2d');
  field.width = COLS; field.height = ROWS;
  var img = fctx.createImageData(COLS, ROWS), ready = false;

  // Match the screen's real pixels, so quarter-cell steps land cleanly instead of flickering
  function resize() {
    canvas.width = Math.round(canvas.clientWidth * (window.devicePixelRatio || 1));
    canvas.height = Math.round(canvas.width * ROWS / COLS);
    if (ready) draw();
  }

  function draw() {
    var d = img.data, i = 0, cell = canvas.width / COLS;
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++, i += 4) {
      var a = SHADE[sim.grid[x + ox][y + oy]] / 255;
      d[i] = GRASS[0] * a; d[i + 1] = GRASS[1] * a; d[i + 2] = GRASS[2] * a; d[i + 3] = 255;
    }
    fctx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(field, 0, 0, canvas.width, canvas.height);
    sim.crea.forEach(function (c) {
      // Drawn as the game does: a 2x2 sprite scaled by creaSize, centered on the cell
      var size = Math.round(Sim.SIZE[c.myType] * 2 * cell);
      ctx.fillStyle = Sim.SPECIES[c.myType].color;
      ctx.fillRect(Math.round((c.myX - ox + 0.5) * cell - size / 2), Math.round((c.myY - oy + 0.5) * cell - size / 2), size, size);
    });
  }

  // Run ahead for a bit so the first frame looks lived-in, a slice at a time to keep the page responsive
  var warm = 1800, last = 0, owed = 0, visible = true;
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; }).observe(canvas);
  (function warmUp() {
    for (var i = 0; i < 200; i++) sim.step();
    if ((warm -= 200) > 0) { setTimeout(warmUp, 0); return; }
    ready = true;
    resize();
    window.addEventListener('resize', resize);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
  })();
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(100, now - last); last = now;
    if (Math.abs(dt - 1000 / 60) < 3) dt = 1000 / 60; // on a 60Hz screen, exactly one step per frame
    owed += dt;
    var n = Math.floor(owed * 60 / 1000 + 1e-6); // the game runs at 60 steps a second
    owed -= n * 1000 / 60;
    if (!visible || !n) return;
    while (n--) sim.step();
    draw();
  }
})();
