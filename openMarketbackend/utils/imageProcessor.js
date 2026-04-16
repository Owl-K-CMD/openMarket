const sharp = require("sharp");

async function processImage(inputBuffer) {
  return await sharp(inputBuffer)
    .resize(800, 600, {
      fit: "cover",
      position: "center"
    })
    .jpeg({ quality: 80, mozjpeg: true })
    .sharpen()
    .modulate({
      brightness: 1.05,
      saturation: 1.1
    })
    .linear(1.05, -5)
    .toBuffer();
}

module.exports = processImage;