// Creates the share image, the public profile photo and the lighter AVIF/WebP
// versions of src/assets/photo.jpg. Run again after changing the photo:
//   node scripts/generate-seo-images.mjs
import sharp from 'sharp';

const source = 'src/assets/photo.jpg';

const background = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#07111c"/><stop offset="1" stop-color="#10263a"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="10" fill="#2b7dff"/>
  <g font-family="Segoe UI, Arial, sans-serif">
    <text x="70" y="225" font-size="80" font-weight="700" fill="#ffffff">Sushil Panthi</text>
    <text x="70" y="305" font-size="36" font-weight="600" fill="#6aa5ff">Founder &amp; Chief Architect</text>
    <text x="70" y="365" font-size="31" fill="#eef5ff">Himnova Technologies &amp; Himnova Academy</text>
    <text x="70" y="430" font-size="29" fill="#b7c9df">Full Stack &amp; Agentic AI Developer</text>
    <text x="70" y="550" font-size="27" fill="#b7c9df">www.sushilpanthi.com.np</text>
  </g>
</svg>`);

const mask = Buffer.from('<svg width="370" height="440"><rect width="370" height="440" rx="32" fill="#fff"/></svg>');
const portrait = await sharp(source)
    .resize(370, 440, { fit: 'cover', position: 'top' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();

await Promise.all([
    sharp(background)
        .composite([{ input: portrait, left: 760, top: 95 }])
        .jpeg({ quality: 88, mozjpeg: true })
        .toFile('public/og-image.jpg'),
    sharp(source).resize({ width: 1200 }).jpeg({ quality: 84, mozjpeg: true }).toFile('public/sushil-panthi.jpg'),
    sharp(source).resize({ width: 800 }).avif({ quality: 60 }).toFile('src/assets/photo.avif'),
    sharp(source).resize({ width: 800 }).webp({ quality: 82 }).toFile('src/assets/photo.webp'),
]);

console.log('Created og-image.jpg, sushil-panthi.jpg, photo.avif and photo.webp');
