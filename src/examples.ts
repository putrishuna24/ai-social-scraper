import { SocialScraper } from './scraper';

async function main() {
  const scraper = new SocialScraper();

  console.log('🔍 AI Social Scraper Demo\n');

  // TikTok profile
  console.log('📱 Fetching TikTok profile...');
  try {
    const tiktok = await scraper.tiktok.profile('charlidamelio');
    console.log('TikTok:', tiktok);
  } catch (err) {
    console.log('TikTok demo skipped (needs balance)');
  }

  // Instagram profile
  console.log('📸 Fetching Instagram profile...');
  try {
    const ig = await scraper.instagram.profile('therock');
    console.log('Instagram:', ig);
  } catch (err) {
    console.log('Instagram demo skipped (needs balance)');
  }

  // YouTube channel
  console.log('🎬 Fetching YouTube channel...');
  try {
    const yt = await scraper.youtube.channel('@MrBeast');
    console.log('YouTube:', yt);
  } catch (err) {
    console.log('YouTube demo skipped (needs balance)');
  }

  console.log('\n✅ Demo completed!');
}

main().catch(console.error);
