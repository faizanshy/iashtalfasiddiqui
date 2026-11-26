// Add public Reel URLs here to embed actual Instagram videos in the portfolio.
// Example: const reelUrls = ['https://www.instagram.com/reel/SHORTCODE/'];
const reelUrls = [
  'https://www.instagram.com/iashtalfasiddiqui/reel/DfNVLWaIvzY/',
  'https://www.instagram.com/iashtalfasiddiqui/reel/DfwgUUKoK-p/',
  'https://www.instagram.com/iashtalfasiddiqui/p/DfC1mHPCPss/'
];
const grid = document.getElementById('reelGrid');
if (grid && reelUrls.length) {
  grid.innerHTML = '';
  reelUrls.slice(0, 6).forEach(url => {
    const box = document.createElement('div'); box.className = 'reel-embed';
    const quote = document.createElement('blockquote'); quote.className = 'instagram-media';
    quote.setAttribute('data-instgrm-permalink', url); quote.setAttribute('data-instgrm-version', '14');
    box.appendChild(quote); grid.appendChild(box);
  });
  if (window.instgrm?.Embeds) window.instgrm.Embeds.process();
}
