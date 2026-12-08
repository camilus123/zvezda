# Changelog

Versions follow MAJOR.MINOR.PATCH: bug fixes raise PATCH, new features raise
MINOR, large changes raise MAJOR. The version is shown at the bottom of the
setup screen and lives in `src/version.js` and `package.json`.

## 1.3.0 (2026-12-06)

Added
- Real surface shapes. The star is now a high-resolution sphere whose vertices
  are displaced by the same giant convective cells that shade the surface, so
  red supergiants and AGB stars get a lumpy, slowly boiling outline while
  dwarfs stay round. Cell height scales with the pressure scale height like the
  cell size (about 0.1 % of the radius on the Sun, a few per cent on red
  supergiants, up to 12 % on AGB stars) and vanishes for radiative hot stars
  and remnants. Lighting follows the displaced surface, so the bumps show at
  the limb and in the limb darkening.
- The camera's zoom limit (1.1.1) and the auto frame now include the relief.

Fixed
- Right after the envelope was ejected (or a supernova went off) the remnant
  was invisible: the light-years-wide nebula pushed the camera's far plane,
  and with it the near plane, so far out that the tiny star was clipped away,
  and the zoom stopped at 2 % of the nebula's frame anyway. The near plane no
  longer depends on the nebula and the zoom goes down to the surface margin.
- Zoomed in on a remnant inside its nebula, the nebula's glow could cover only
  part of the screen, cut off along a straight line that moved with the camera.
  The nebula was a quad light-years wide seen from a few thousand km, beyond
  what single-precision floats can place. Nebulae, winds and supernova remnants
  are now drawn as a screen-filling quad with the geometry worked out per ray.
- Time now stops when nothing changes any more: at the end of the track for
  neutron stars, black holes and total disruption, and for white dwarfs when
  they have cooled below 2000 K (a black dwarf). The simulation pauses there
  with an end card; Resume still works for a look around.

## 1.2.0 (2026-12-06)

Added
- Published on GitHub Pages at https://camilus123.github.io/zvezda/ (the
  one-file `zvezda.html` is there too). A workflow republishes the site on every
  push to `main`; it copies the committed runtime files and builds nothing.

## 1.1.1 (2026-12-06)

Fixed
- Zooming in could take the camera inside the star, leaving a black screen.
  The camera now stops 20 % of the radius above the surface (the equator of a
  rotating star, a neutron star's surface, or a black hole's shadow). The limit
  follows the radius as it changes, from supergiants to neutron stars, with or
  without auto frame, and also holds when panning or orbiting.

## 1.1.0 (2026-11-13)

Added
- FPS counter (button **FPS** or key **P**, also on the setup screen): frame
  rate, frame time and its worst case, and a breakdown of each frame into
  simulation, rendering (CPU), interface and idle/browser time, with a rolling
  graph and 60 Hz / 240 Hz reference lines. GPU time is measured where the
  browser allows it (Chrome and Edge on most desktops; not Firefox). Also shows
  how long the evolutionary track took to compute.
- Layouts for smaller screens: on phones held upright the panels become a
  tabbed sheet (Star / Energy / Activity) that folds away; on tablets in
  landscape, short laptop screens and phones held sideways they form a column on
  the right. The star is centred and sized in whatever part of the screen the
  panels leave free, on every layout.
- Touch: larger targets (at least 40 px), bigger slider handles, number fields
  that do not trigger zoom on iOS, no double-tap page zoom, safe-area insets
  for notched phones, double-tap (or double-click) to reset the view, tap a
  caption to dismiss it.
- Version number.

Changed
- The compact clock leaves out "paused" (the bar already shows it) and
  shortens the exposure label so nothing is cut off.

## 1.0.0 (2026-11-12)

First numbered version: everything up to this point.
- SSE stellar evolution (machine-translated from the Fortran, verified against
  it), wind prescriptions, Fryer et al. 2012 remnants, pair instability,
  rotation, schematic helium flash, thermal pulses and supernova light curves.
- Renderer: blackbody colour, limb darkening, granulation, gravity darkening,
  HDR with auto-exposure, scale references, winds, nebulae, supernova remnants,
  white dwarfs, neutron stars, black holes with lensing.
- Magnetic activity (spots, flares, coronal mass ejections, prominences) and the
  energy-sources panel, including carbon to silicon burning and super-AGB
  carbon burning.
- English and Slovenian; single-file build (`zvezda.html`).
- Fix: the red-giant panel and caption no longer describe a degenerate core for
  stars above about 2 M☉ (their cores ignite helium before becoming degenerate).
