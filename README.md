# Story Type

Put brand fonts on story and post-sized photos and videos, in the browser. An internal Graedance tool.

- Folio Book, Spectral Light and Spectral Light Italic come with the app. Add any other font file (.ttf, .otf, .woff, .woff2) and it is kept on your device and never uploaded.
- Take or choose a photo or a video and type. Tap the picture where you want the words, or tap the grid to put them in one of nine places. Texts in the same place stack in a tidy column and line up on their own.
- iPhone HEIC photos open in every browser. Where the browser cannot read them itself, a decoder is fetched the first time one is opened.
- Pick the shape of the finished picture at its left side: 9:16 for a story, 4:5 or 2:3 for a post. Photos keep their framing and texts keep their place when the shape changes.
- Split the picture into two or three stacked panels, in any of the three shapes, and mix photos and videos in them. Choosing two or three files together splits it for you.
- Four fixed sizes: S, M, L and XL. M is the recommended size for reading text.
- For text on a busy picture, give it a soft glow or a square-cornered block behind it. The glow or block is dark behind light text and light behind dark text.
- Drag a text to place it by hand. It catches on the margins, the middle and the edges of the other texts.
- Share or save the finished picture (1080 x 1920 for a story, 2160 x 2700 for 4:5, 2160 x 3240 for 2:3), or copy the text alone on a clear background. With a video on the picture it makes a video, as long as the longest clip and up to a minute. The video is built frame by frame from the clips themselves, at their own frame rate up to 60 a second, so motion stays as smooth as it was filmed. Where a browser or a file does not allow that, it is recorded as it plays, at the normal size.

One page, no build step, no tracking. Open `index.html` from any web server.

## Fonts

Spectral is by Production Type, copyright 2017 The Spectral Project Authors, used under the SIL Open Font License 1.1 (https://openfontlicense.org). The files in `fonts/` are unchanged.

Folio Book is a commercial font, copyright Bitstream Inc. It is here for Graedance's own internal use and is not free to copy or reuse.

## Third-party code

`vendor/libheif-bundle.js` is the HEIC decoder from libheif-js 1.23.7, unchanged, under the GNU Lesser General Public License 3.0. See `vendor/README.md`.
