# Portrait-led portfolio hero
The user preferred the previous warm cream, deep green-black and burnt orange palette but asked to replace the large 3D object with their own graduation portrait, isolated from its backdrop. The subject sits in front of animated PORTFOLIO lettering, separate from the readable name and introduction. The image was edited using the supplied photograph to remove its background and improve clarity; AI enhancement may infer small details from the low-resolution source.
GSAP animates the wordmark letter by letter and applies subtle independent scroll parallax to the cutout and headline. The horizontal gallery and mobile swipe remain intact and motion remains optional. The former 3D dependency is removed, reducing the bundle.

## Original photo / compact exhibit revision
The owner chose a real side-profile outdoor photo and rejected AI face regeneration. Use the original camera pixels, crop the screenshot to remove its mobile interface, and use SVG clipping as a compositional frame while preserving the person and real tree. The person appears to break out of a leaning photographic panel. The previous synthesized cutout is removed. Keep the gallery compact with the next project partially visible and use measured offsets for navigation, rather than full-viewport cards.

## Return to the original graduation photo
The owner selected their first graduation photo instead of the outdoors composition. Use camera pixels from the supplied screenshot, crop the surrounding phone UI, and hide the graduation backdrop with an SVG silhouette. The original face, suit and pose are never synthesized. Keep the compact horizontal exhibit and responsive wordmark fit.

## Correct first portrait
The owner clarified that the intended portrait is the original high-resolution red-background headshot, not the graduation event photograph. Display its unaltered source JPEG through a non-generative SVG red chroma key. The filter derives an opacity mask from red-minus-green chroma, erodes the mask slightly to remove fringe, and composites the source colors back through it. Preserve the compact gallery, wordmark fit and mobile layout.

## ID card concept (selected by owner)
The owner requested an original red-background portrait inside a hanging ID card. Preserve the headshot JPEG as supplied. The new editorial hero separates the full wordmark and name from the object instead of placing a large cutout over text. Draw an original cream credential, dark textile strap with stitch pattern, metal clasp, and red photo panel; light GSAP transforms support pointer/touch drag, elastic spring-back and keyboard nudge. No WebGL or additional runtime dependency. Reference: [Vercel interactive event badge](https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber), used only as interaction inspiration.
