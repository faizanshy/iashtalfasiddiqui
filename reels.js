
// Instagram Reel and Post URLs
const reelUrls = [
  'https://www.instagram.com/iashtalfasiddiqui/reel/DfNVLWaIvzY/',
  'https://www.instagram.com/iashtalfasiddiqui/reel/DfwgUUKoK-p/',
  'https://www.instagram.com/iashtalfasiddiqui/p/DfC1mHPCPss/'
];

const grid = document.getElementById('reelGrid');

if (grid && reelUrls.length) {
  grid.innerHTML = '';

  reelUrls.slice(0, 6).forEach(url => {
    const box = document.createElement('div');
    box.className = 'reel-embed';

    const quote = document.createElement('blockquote');
    quote.className = 'instagram-media';
    quote.setAttribute('data-instgrm-permalink', url);
    quote.setAttribute('data-instgrm-version', '14');

    box.appendChild(quote);
    grid.appendChild(box);
  });

  // Load Instagram embeds
  if (window.instgrm?.Embeds) {
    window.instgrm.Embeds.process();
  } else {
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => {
      window.instgrm?.Embeds?.process();
    };
    document.body.appendChild(script);
  }
}
