/* De Celestino Incorporated — interactive bronze cursor spotlight.
   Adds the mouse-tracking glow (in the firm's #80683d bronze) on top of the
   existing static "ambient-lit" breathing pools, for sections marked
   with both "ambient-lit" and "interactive". Disabled for touch devices
   and for anyone who has asked their system to reduce motion. */
(function () {
  var sections = document.querySelectorAll('.ambient-lit.interactive');
  if (!sections.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var noHover = window.matchMedia('(hover: none)').matches;
  if (reduceMotion || noHover) return;

  sections.forEach(function (section) {
    var targetX = section.offsetWidth * 0.5;
    var targetY = section.offsetHeight * 0.3;
    var currentX = targetX;
    var currentY = targetY;
    var raf = null;

    function animate() {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      section.style.setProperty('--mx', currentX.toFixed(1) + 'px');
      section.style.setProperty('--my', currentY.toFixed(1) + 'px');
      raf = requestAnimationFrame(animate);
    }

    section.addEventListener('pointerenter', function () {
      section.style.setProperty('--glow-o', '1');
      if (!raf) raf = requestAnimationFrame(animate);
    });

    section.addEventListener('pointermove', function (e) {
      var rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    });

    section.addEventListener('pointerleave', function () {
      section.style.setProperty('--glow-o', '0');
      if (raf) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    });
  });
})();
