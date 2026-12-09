// Give the site a fresh Picsum photo background on every page load.
var marketBackgroundSeed = 'marketbudget-' + Date.now() + '-' + Math.floor(Math.random() * 1000000);
document.documentElement.style.setProperty(
    '--market-site-background',
    'url("https://picsum.photos/seed/' + marketBackgroundSeed + '/1920/1200")'
);
