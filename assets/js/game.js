/* Project pages: click a screenshot to zoom it, and keep the header footage running. */
(function () {
  'use strict';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header footage. Browsers pause it when the tab is hidden and don't always start it again. */
  var video = document.querySelector('.hero video');
  if (video && still) { video.autoplay = false; video.pause(); }
  if (video && !still) {
    var resume = function () { if (!document.hidden && video.paused) video.play().catch(function () {}); };
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('pageshow', resume);
    window.addEventListener('focus', resume);
  }

  /* Screenshots. Without this script the links simply open the image. */
  var shots = document.querySelectorAll('.shots a');
  if (!shots.length || !window.HTMLDialogElement) return;
  var box = document.createElement('dialog');
  box.className = 'zoom';
  box.setAttribute('aria-label', 'Screenshot');
  var big = document.createElement('img');
  box.appendChild(big);
  document.body.appendChild(box);
  var from = null, closing = false, byMouse = false;

  // The transform that puts the big image exactly over its thumbnail
  function overThumb() {
    var a = from.getBoundingClientRect(), b = big.getBoundingClientRect();
    return 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + a.width / b.width + ')';
  }
  function run(open) {
    var time = { duration: still ? 0 : 220, easing: 'ease-out', fill: 'both' };
    // Closing starts from wherever the image is now. Then drop the last animation, which would throw off the measuring.
    var here = { transform: open ? 'none' : getComputedStyle(big).transform };
    big.getAnimations().forEach(function (old) { old.cancel(); });
    var there = { transform: overThumb() };
    var clear = { backgroundColor: 'rgba(0,0,0,0)' }, dark = { backgroundColor: 'rgba(0,0,0,.9)' };
    box.animate(open ? [clear, dark] : [dark, clear], time);
    return big.animate(open ? [there, here] : [here, there], time);
  }
  function close() {
    if (closing) return;
    closing = true;
    run(false);
    // A timer, not the animation's finish event, which may never fire in a hidden tab
    setTimeout(function () {
      box.close();
      // Closing hands focus back to the thumbnail; drop it after a mouse click so no focus ring shows
      if (byMouse) document.activeElement.blur();
      from.style.visibility = '';
      closing = false;
    }, still ? 0 : 220);
  }

  shots.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // still allow opening in a new tab on purpose
      e.preventDefault();
      if (box.open) return;
      from = link.querySelector('img');
      byMouse = e.detail > 0; // 0 means the keyboard opened it
      // Show the thumbnail right away, enlarged, then swap in the full image once it loads
      var full = new Image(), mine = from;
      big.src = from.currentSrc || from.src;
      big.alt = from.alt;
      big.className = from.className;
      big.style.setProperty('--ratio', from.naturalWidth / from.naturalHeight || 16 / 9);
      full.onload = function () { if (from === mine) big.src = full.src; };
      full.src = link.href;
      box.showModal();
      from.style.visibility = 'hidden';
      run(true);
    });
  });
  box.addEventListener('click', close);
  box.addEventListener('cancel', function (e) { e.preventDefault(); close(); }); // Esc
})();
