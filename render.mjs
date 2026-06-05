#!/usr/bin/env node
/**
 * render.mjs — Carrossel BR Pro
 * Renderiza cada <section class="slide"> de um index.html em PNG.
 *
 * Uso:
 *   node render.mjs <pasta-da-tarefa>
 *   node render.mjs carrossel-vibe-coding
 *
 * Lê:   <pasta>/index.html
 * Gera: <pasta>/output/slide-01.png, slide-02.png, ...
 *
 * Cada .slide deve ter a classe de tamanho (.feed / .quadrado / .story).
 * O escalonamento (deviceScaleFactor) garante PNG nítido no tamanho exato.
 */

import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const TAMANHOS = {
  feed:     { w: 1080, h: 1350 }, // Instagram 4:5
  quadrado: { w: 1080, h: 1080 }, // Feed 1:1
  story:    { w: 1080, h: 1920 }, // Stories / Reels 9:16
};

async function main() {
  const pastaArg = process.argv[2];
  if (!pastaArg) {
    console.error('Uso: node render.mjs <pasta-da-tarefa>');
    process.exit(1);
  }

  const pasta = path.resolve(process.cwd(), pastaArg);
  const htmlPath = path.join(pasta, 'index.html');
  const outDir = path.join(pasta, 'output');

  if (!fs.existsSync(htmlPath)) {
    console.error(`Não achei ${htmlPath}. Copie o template-semente para a pasta da tarefa como index.html.`);
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });

  // file:// para resolver imagens locais relativas em assets/
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });

  // Espera fontes carregarem antes de medir/recortar
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const slides = await page.$$('.slide');
  if (slides.length === 0) {
    console.error('Nenhum elemento .slide encontrado no index.html.');
    await browser.close();
    process.exit(1);
  }

  console.log(`\nRenderizando ${slides.length} slide(s) de ${pastaArg}...\n`);

  let n = 0;
  for (const slide of slides) {
    n++;
    // Detecta o tamanho pela classe aplicada
    const classe = await slide.getAttribute('class');
    let chave = 'feed';
    if (/\bquadrado\b/.test(classe)) chave = 'quadrado';
    else if (/\bstory\b/.test(classe)) chave = 'story';
    const { w, h } = TAMANHOS[chave];

    const nome = `slide-${String(n).padStart(2, '0')}.png`;
    const destino = path.join(outDir, nome);

    await slide.screenshot({ path: destino });

    // Confere dimensões reais do nó
    const box = await slide.boundingBox();
    const okW = Math.round(box.width) === w;
    const okH = Math.round(box.height) === h;
    const flag = okW && okH ? 'OK ' : '!! ';
    console.log(`  ${flag}${nome}  ${Math.round(box.width)}×${Math.round(box.height)}  (esperado ${w}×${h}, ${chave})`);
  }

  await browser.close();
  console.log(`\nPronto. ${n} PNG(s) em ${path.relative(process.cwd(), outDir)}/\n`);
}

main().catch((err) => {
  console.error('Erro no render:', err);
  process.exit(1);
});
