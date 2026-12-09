# Animation and Bug Audit

## Verified animation paths

- Hero slideshow uses one data-driven interval, six-second slide timing, opacity crossfade, and a seven-second Ken Burns zoom. The active image remains present while the next image fades in, so there is no intentional blank frame.
- Hero content entrance uses one staggered CSS animation sequence.
- Scroll reveals use one `IntersectionObserver`, unobserve elements after reveal, and reveal all content when reduced motion or IntersectionObserver is unavailable.
- Navigation, card, image, button, FAQ, modal, lightbox, and form transitions are CSS-only and use shared motion tokens.
- `prefers-reduced-motion` disables or minimizes animations and makes reveal content immediately visible.

## Verified fixes and safeguards

- Mobile drawer now locks body scrolling while open and restores the prior overflow state on close/Escape.
- Fixed mobile booking CTA has safe-area padding and page bottom space to prevent content obstruction.
- Hero mobile layout uses a bounded height, responsive focal point, stacked CTAs, and no layout-changing animation.
- No duplicate theme engine or animation library was introduced.
- No `requestAnimationFrame` loops or non-passive scroll listeners were found.

## Remaining limitations

Browser console inspection, real device rendering, CPU profiling, and screenshot comparison were unavailable. `python tests/verify.py` and Node syntax checks are the executed verification for this pass.
