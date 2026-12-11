# Black-hole implementation research notes

## Verified principles
- NASA SVS 14619: gravitational lensing bends light paths; the shadow is larger than the event horizon; the approaching side of the disk is brighter through relativistic Doppler beaming; turbulent disk structure and the Einstein ring are visually important. The page explicitly describes the visualization as qualitatively correct and simplified rather than a full GR ray tracer.
- NASA Black Hole Anatomy: event horizon captures light; the shadow is roughly twice the actual surface; photon rings are thin, fainter, highly distorted disk images; Doppler beaming makes approaching material brighter/bluer and receding material dimmer/redder.
- EHT Simulations Gallery: secondary and tertiary images arise from lensing; the central dark shadow and asymmetric disk brightness are key; GRMHD simulations show turbulence and wavelength-dependent disk transparency.
- Three.js ShaderMaterial: GLSL shaders run on the GPU; uniforms update each frame; WebGL2 extensions/GLSL3 are available. This project has no Three.js dependency, so a native WebGL2 fullscreen renderer avoids adding a runtime dependency.
- oseiskar/black-hole: GPU GLSL integration of Schwarzschild geodesic ODEs is a sound reference; it documents adaptive steps, Doppler shift/beaming and the need for quality controls, while noting that its disk texture is intentionally fake.
- kyleyhw/black_hole: current Kerr reference uses per-pixel null-geodesic integration in WebGL2, Hamiltonian Kerr-Schild coordinates, disk redshift and adaptive quality. Use as conceptual reference only; do not copy code.
- 0xydev/blackhole: MIT-licensed reference uses a fullscreen GLSL shader, adaptive integration, procedural stars, disk temperature profile, Doppler beaming and early termination. Use as conceptual reference only; do not copy code.

## Implementation decision
Use a self-contained native WebGL2 canvas with a fullscreen triangle and an original GLSL fragment shader. It will integrate a 2D Schwarzschild-inspired light path per pixel, detect disk crossings, bend a procedural starfield, shade a turbulent accretion disk with temperature and Doppler asymmetry, add photon-ring contribution, and expose adaptive quality. It is a visual portfolio feature rather than a scientific instrument, so comments will state that it is inspired by the cited physics, not a precision simulator.

## Sources
- https://svs.gsfc.nasa.gov/14619
- https://science.nasa.gov/universe/black-holes/anatomy/
- https://eventhorizontelescope.org/simulations-gallery
- https://threejs.org/docs/pages/ShaderMaterial.html
- https://github.com/oseiskar/black-hole
- https://oseiskar.github.io/black-hole/docs/physics.html
- https://github.com/kyleyhw/black_hole
- https://github.com/0xydev/blackhole
