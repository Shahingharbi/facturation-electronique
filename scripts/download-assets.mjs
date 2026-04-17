import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { dirname, join } from 'path';

const CONCURRENT = 4;

const fonts = [
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849d751723b29422b94c8ac_Maison%20Neue%20Extended.woff2', name: 'MaisonNeueExtended-400.woff2' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849d782012430716614bdda_Maison%20Neue%20Extended%20600.woff2', name: 'MaisonNeueExtended-600.woff2' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849d7f65a24782d11265756_Ginto%20Nord.woff2', name: 'GintoNord-500.woff2' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849d7b54da6ad62ff72f1f4_Ginto%20Normal.woff2', name: 'GintoNormal-500.woff2' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849d9d363fe40a025db2626_Maison%20Neue%20400.woff2', name: 'MaisonNeue-400.woff2' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/6849da01fbe51915b7f38c77_Maison%20Neue%20700.woff2', name: 'MaisonNeue-700.woff2' },
];

const images = [
  // Logo
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787867d_Attentive%20icon.svg', name: 'attentive-logo.svg' },
  // Favicons
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68ca2e64ae46fe3b4e3e3b6c_Favicon%20Attentive.ico', name: 'seo/favicon.ico' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68ca2e6c606533d7226b1000_Webclip%20Attentive.png', name: 'seo/webclip.png' },
  // Nav icons
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878688_Mobile%20Display.svg', name: 'icons/mobile-display.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878689_Magic.svg', name: 'icons/magic.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787868a_Home.svg', name: 'icons/home.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787868d_Growth.svg', name: 'icons/growth.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787868e_Star.svg', name: 'icons/star.svg' },
  // Hero slider images
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/698e6ae42208e7e53aec91c2_homepage_hero_slide-1.avif', name: 'hero/slide-1.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/698e6ae4fc7810e1f1bdba7b_homepage_hero_slide-2.avif', name: 'hero/slide-2.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/698e6ae4d3e7bd6f0b05d33f_homepage_hero_slide-3.avif', name: 'hero/slide-3.avif' },
  // Personalized messages cards
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787869d_home-channels-sms.avif', name: 'channels/sms.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787869e_home-channels-email.avif', name: 'channels/email.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787869f_home-channels-list-growth.avif', name: 'channels/list-growth.avif' },
  // AI data flow illustration
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da1278786a0_home-data-flow.avif', name: 'illustrations/data-flow.avif' },
  // AI features cards
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da1278786a1_home-ai-card-1.avif', name: 'ai/card-1.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da1278786a2_home-ai-card-2.avif', name: 'ai/card-2.avif' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da1278786a3_home-ai-card-3.avif', name: 'ai/card-3.avif' },
  // Brand logos
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878672_Crate%26Barrel.svg', name: 'logos/crate-barrel.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878673_Crocs.svg', name: 'logos/crocs.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878674_UGG.svg', name: 'logos/ugg.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878675_Dyson.svg', name: 'logos/dyson.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878676_Frye.svg', name: 'logos/frye.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da127878677_H%26M.svg', name: 'logos/hm.svg' },
  // G2 and Capterra
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787867e_G2.svg', name: 'logos/g2.svg' },
  { url: 'https://cdn.prod.website-files.com/684306b795a2c402456e92ba/68c7f39e24ac0da12787867f_Capterra.svg', name: 'logos/capterra.svg' },
];

async function downloadFile(url, destPath) {
  try {
    const fullPath = join('public', destPath);
    const dir = dirname(fullPath);
    if (!existsSync(dir)) await mkdir(dir, { recursive: true });

    const response = await fetch(url);
    if (!response.ok) {
      console.log(`  SKIP ${destPath} (${response.status})`);
      return false;
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(fullPath, buffer);
    console.log(`  OK   ${destPath} (${(buffer.length / 1024).toFixed(1)}KB)`);
    return true;
  } catch (err) {
    console.log(`  FAIL ${destPath}: ${err.message}`);
    return false;
  }
}

async function downloadBatch(items, label) {
  console.log(`\n--- ${label} ---`);
  let ok = 0, fail = 0;

  for (let i = 0; i < items.length; i += CONCURRENT) {
    const batch = items.slice(i, i + CONCURRENT);
    const results = await Promise.all(
      batch.map(item => downloadFile(item.url, item.dest || item.name))
    );
    ok += results.filter(Boolean).length;
    fail += results.filter(r => !r).length;
  }

  console.log(`${label}: ${ok} OK, ${fail} failed`);
}

async function main() {
  // Create directories
  for (const dir of ['public/fonts', 'public/images', 'public/seo', 'public/images/icons', 'public/images/hero', 'public/images/channels', 'public/images/illustrations', 'public/images/ai', 'public/images/logos']) {
    if (!existsSync(dir)) await mkdir(dir, { recursive: true });
  }

  // Download fonts to public/fonts/
  await downloadBatch(
    fonts.map(f => ({ url: f.url, name: `fonts/${f.name}` })),
    'Fonts'
  );

  // Download images
  await downloadBatch(
    images.map(i => ({ url: i.url, name: `images/${i.name}` })),
    'Images'
  );

  console.log('\nDone!');
}

main().catch(console.error);
