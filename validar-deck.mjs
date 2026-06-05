#!/usr/bin/env node
/**
 * validar-deck.mjs — Carrossel BR Pro
 * Mede o DOM real renderizado (não é scan estático) e reporta problemas de layout.
 *
 * Uso: node validar-deck.mjs <pasta-da-tarefa>
 * Sai com código 1 se houver qualquer FALHA.
 *
 * Regras:
 *  R1 Overflow      — conteúdo vaza o .slide
 *  R2 Borda         — conteúdo encosta na borda (< 48px de margem segura)
 *  R3 Rodapé        — conteúdo colide com .rodape / número de página
 *  R4 Fonte mínima  — texto < 26px (ilegível no feed do celular)
 *  R5 Densidade     — slide vertical com < 70% de altura preenchida (4 faixas)
 *  R6 Suíço pesado  — título display em peso >= 700 no sistema Suíço
 *  R7 CTA final     — último slide não tem marca de CTA (.cta / data-cta)
 */

import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const SAFE = 48;        // margem segura em px
const FONTE_MIN = 26;   // px
const DENSIDADE_MIN = 0.70;

async function main() {
  const pastaArg = process.argv[2];
  if (!pastaArg) { console.error('Uso: node validar-deck.mjs <pasta-da-tarefa>'); process.exit(1); }
  const pasta = path.resolve(process.cwd(), pastaArg);
  const htmlPath = path.join(pasta, 'index.html');
  if (!fs.existsSync(htmlPath)) { console.error(`Não achei ${htmlPath}`); process.exit(1); }

  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const problemas = await page.evaluate(({ SAFE, FONTE_MIN, DENSIDADE_MIN }) => {
    const out = [];
    const slides = [...document.querySelectorAll('.slide')];
    const sistema = document.documentElement.dataset.sistema
      || (document.querySelector('.slide')?.className.match(/suico/) ? 'suico' : '');

    slides.forEach((slide, i) => {
      const idx = String(i + 1).padStart(2, '0');
      const sb = slide.getBoundingClientRect();

      // R1 Overflow
      if (slide.scrollHeight > slide.clientHeight + 2 || slide.scrollWidth > slide.clientWidth + 2) {
        out.push(`FALHA R1 [slide ${idx}] conteúdo vaza (${slide.scrollWidth}×${slide.scrollHeight} > ${slide.clientWidth}×${slide.clientHeight})`);
      }

      // R2/R3/R4 por elemento de texto
      const textos = [...slide.querySelectorAll('h1,h2,h3,h4,p,span,li,div')]
        .filter(el => el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
      const rodape = slide.querySelector('.rodape');
      const rRod = rodape ? rodape.getBoundingClientRect() : null;

      textos.forEach(el => {
        const r = el.getBoundingClientRect();
        const fs_ = parseFloat(getComputedStyle(el).fontSize);
        // R2 borda
        if (r.left < sb.left + SAFE - 1 || r.right > sb.right - SAFE + 1 ||
            r.top < sb.top + SAFE - 1) {
          // só conta texto, não imagens full-bleed
          out.push(`AVISO R2 [slide ${idx}] texto perto da borda (< ${SAFE}px)`);
        }
        // R4 fonte mínima
        if (fs_ && fs_ < FONTE_MIN && el.textContent.trim().length > 1) {
          out.push(`AVISO R4 [slide ${idx}] fonte ${fs_.toFixed(0)}px < ${FONTE_MIN}px: "${el.textContent.trim().slice(0,28)}"`);
        }
        // R3 colisão com rodapé
        if (rRod && r.bottom > rRod.top + 2 && el !== rodape && !rodape.contains(el)) {
          out.push(`FALHA R3 [slide ${idx}] conteúdo invade o rodapé`);
        }
      });

      // R5 densidade vertical (só feed/story)
      const ehVertical = /\b(feed|story)\b/.test(slide.className);
      if (ehVertical) {
        let topo = Infinity, base = -Infinity;
        [...slide.querySelectorAll('*')].forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.width > 4 && r.height > 4) { topo = Math.min(topo, r.top); base = Math.max(base, r.bottom); }
        });
        const preenchido = (base - topo) / sb.height;
        if (preenchido < DENSIDADE_MIN) {
          out.push(`AVISO R5 [slide ${idx}] só ${(preenchido*100).toFixed(0)}% de altura preenchida (mín ${DENSIDADE_MIN*100}%)`);
        }
      }

      // R6 Suíço peso pesado
      if (sistema === 'suico') {
        const titulos = [...slide.querySelectorAll('h1,h2,.h-hero,.h-statement,.h-xl')];
        titulos.forEach(t => {
          const cs = getComputedStyle(t);
          const w = parseInt(cs.fontWeight, 10);
          const size = parseFloat(cs.fontSize);
          if (size >= 60 && w >= 700) {
            out.push(`AVISO R6 [slide ${idx}] Suíço: título ${size.toFixed(0)}px em peso ${w} (quanto maior, mais fino)`);
          }
        });
      }
    });

    // R7 CTA no último slide
    const ultimo = slides[slides.length - 1];
    if (ultimo && !ultimo.querySelector('.cta') && !ultimo.dataset.cta) {
      out.push(`AVISO R7 [slide ${String(slides.length).padStart(2,'0')}] último slide sem marca de CTA (.cta ou data-cta)`);
    }

    return out;
  }, { SAFE, FONTE_MIN, DENSIDADE_MIN });

  await browser.close();

  const falhas = problemas.filter(p => p.startsWith('FALHA'));
  const avisos = problemas.filter(p => p.startsWith('AVISO'));

  console.log(`\nValidação de ${pastaArg}\n`);
  if (problemas.length === 0) {
    console.log('  Tudo certo. Nenhum problema encontrado.\n');
    process.exit(0);
  }
  falhas.forEach(f => console.log('  ' + f));
  avisos.forEach(a => console.log('  ' + a));
  console.log(`\n  ${falhas.length} falha(s), ${avisos.length} aviso(s).\n`);
  process.exit(falhas.length > 0 ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
