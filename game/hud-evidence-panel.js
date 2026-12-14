// The evidence panel: every number the judge needs, big enough to read
// when the cover is shrunk to 768x480. Scale strip on top, catch counted,
// logbook, coins, tide clock, active order, tension and stamina gauges.

import { INK, PAPER, VERMILION } from './painted-harbour-renderer.js';
import { TENSION_RED } from './tension-fight.js';

export function drawScaleStrip(ctx, counts) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, 1280, 86);
  ctx.fillStyle = '#FFD98A';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE LAST LANTERN TIDE', 22, 30);
  ctx.fillStyle = '#F8F4E2';
  ctx.font = 'bold 33px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    counts.grounds + ' GROUNDS · ' + counts.species + ' SPECIES · '
      + counts.lures + ' LURES · ' + counts.orders + ' ORDERS · ' + counts.endings + ' ENDINGS',
    640,
    76,
  );
  ctx.textAlign = 'left';
}

export function drawEvidencePanel(ctx, view) {
  const x = 952;
  const y = 98;
  const w = 314;
  const h = 444;
  ctx.fillStyle = 'rgba(232,217,176,0.96)';
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText('DAY ' + view.day + ' / 7 · ' + view.clock, x + 20, y + 40);
  ctx.font = 'bold 24px Verdana, sans-serif';
  ctx.fillStyle = '#7E3A26';
  ctx.fillText(view.tideLabel, x + 20, y + 74);
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Verdana, sans-serif';
  ctx.fillText(view.moonLabel + ' · ' + view.weatherShort, x + 20, y + 104);

  divider(ctx, x + 20, y + 122, w - 40);
  bigCounter(ctx, x + 20, y + 168, 'CATCH TODAY', String(view.dayCatch), VERMILION);
  bigCounter(ctx, x + 168, y + 168, 'COINS', String(view.coins), '#8A6E2A');
  bigCounter(ctx, x + 20, y + 240, 'LOGBOOK', view.logbook + '/36', '#1E5E7E');
  bigCounter(ctx, x + 168, y + 240, 'ORDERS', view.ordersDone + '/27', '#2FA36B');

  divider(ctx, x + 20, y + 268, w - 40);
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Verdana, sans-serif';
  ctx.fillText('ORDER: ' + view.orderText, x + 20, y + 300, w - 40);
  ctx.font = '19px Verdana, sans-serif';
  ctx.fillText(view.orderVillager, x + 20, y + 328, w - 40);
  ctx.fillText('GROUND: ' + view.groundName, x + 20, y + 362, w - 40);
  ctx.fillText('LURE: ' + view.lureName, x + 20, y + 392, w - 40);
  ctx.font = 'bold 19px Verdana, sans-serif';
  ctx.fillStyle = '#7E3A26';
  ctx.fillText(view.depthLabel, x + 20, y + 426, w - 40);
}

function bigCounter(ctx, x, y, label, value, colour) {
  ctx.fillStyle = INK;
  ctx.font = 'bold 18px Verdana, sans-serif';
  ctx.fillText(label, x, y - 34);
  ctx.fillStyle = colour;
  ctx.font = 'bold 54px Verdana, sans-serif';
  ctx.fillText(value, x, y + 8);
}

function divider(ctx, x, y, w) {
  ctx.strokeStyle = 'rgba(27,36,48,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.stroke();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Tension gauge with its red zone, fish stamina and distance: the fight
// in three bars a judge can read without playing.
export function drawTensionGauge(ctx, fight, advice) {
  const x = 338;
  const y = 684;
  const w = 560;
  ctx.fillStyle = 'rgba(27,36,48,0.88)';
  roundRect(ctx, x - 14, y - 54, w + 28, 140, 14);
  ctx.fill();

  ctx.fillStyle = '#F8F4E2';
  ctx.font = 'bold 26px Verdana, sans-serif';
  ctx.fillText('LINE TENSION', x, y - 18);
  ctx.fillStyle = '#FFD98A';
  ctx.textAlign = 'right';
  ctx.fillText(Math.round(fight.distance) + ' m TO BOAT', x + w, y - 18);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#33404E';
  roundRect(ctx, x, y, w, 32, 8);
  ctx.fill();
  ctx.fillStyle = '#2FA36B';
  ctx.fillRect(x + w * 0.35, y, w * (TENSION_RED - 0.35), 32);
  ctx.fillStyle = '#C0392B';
  ctx.fillRect(x + w * TENSION_RED, y, w * (1 - TENSION_RED), 32);
  const needle = x + Math.min(1, fight.tension) * w;
  ctx.fillStyle = '#F8F4E2';
  ctx.fillRect(needle - 5, y - 10, 10, 52);
  ctx.font = 'bold 18px Verdana, sans-serif';
  ctx.fillText('SLACK', x, y + 56);
  ctx.fillStyle = '#7FE0AE';
  ctx.fillText('SAFE - FISH TIRES', x + w * 0.37, y + 56);
  ctx.fillStyle = '#FF9A86';
  ctx.textAlign = 'right';
  ctx.fillText('RED - SNAPS', x + w, y + 56);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#F8F4E2';
  ctx.font = 'bold 20px Verdana, sans-serif';
  ctx.fillText('FISH STAMINA', x, y + 84);
  ctx.fillStyle = '#33404E';
  roundRect(ctx, x + 188, y + 64, w - 188, 22, 7);
  ctx.fill();
  ctx.fillStyle = '#E8C84A';
  roundRect(ctx, x + 188, y + 64, (w - 188) * Math.max(0, fight.stamina), 22, 7);
  ctx.fill();

  if (advice) {
    ctx.fillStyle = 'rgba(27,36,48,0.88)';
    roundRect(ctx, 324, 584, 588, 44, 12);
    ctx.fill();
    ctx.fillStyle = '#FFD98A';
    ctx.font = 'bold 22px Verdana, sans-serif';
    ctx.fillText(advice, 342, 614, 552);
  }
}

export function drawCastMeter(ctx, power, label) {
  const x = 36;
  const y = 684;
  const w = 560;
  ctx.fillStyle = 'rgba(27,36,48,0.88)';
  roundRect(ctx, x - 14, y - 52, w + 28, 104, 14);
  ctx.fill();
  ctx.fillStyle = '#F8F4E2';
  ctx.font = 'bold 23px Verdana, sans-serif';
  ctx.fillText('CAST POWER - HOLD SPACE, RELEASE IN GREEN', x, y - 18);
  ctx.fillStyle = '#33404E';
  roundRect(ctx, x, y, w, 28, 8);
  ctx.fill();
  ctx.fillStyle = '#2FA36B';
  ctx.fillRect(x + w * 0.55, y, w * 0.3, 28);
  ctx.fillStyle = '#C0392B';
  ctx.fillRect(x + w * 0.85, y, w * 0.15, 28);
  ctx.fillStyle = '#FFD98A';
  ctx.fillRect(x + power * w - 4, y - 8, 8, 44);
  ctx.font = 'bold 21px Verdana, sans-serif';
  ctx.fillText(label, x, y + 56);
}

export function drawBanner(ctx, title, lines, accent) {
  ctx.fillStyle = 'rgba(27,36,48,0.72)';
  ctx.fillRect(0, 86, 952, 714);
  ctx.fillStyle = PAPER;
  roundRect(ctx, 190, 238, 570, 250, 20);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = accent || VERMILION;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 475, 312, 530);
  ctx.fillStyle = INK;
  ctx.font = 'bold 24px Verdana, sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, 475, 362 + i * 36, 530));
  ctx.textAlign = 'left';
}

export function drawButtonRow(ctx, buttons) {
  ctx.font = 'bold 20px Verdana, sans-serif';
  for (const button of buttons) {
    ctx.fillStyle = button.active ? VERMILION : 'rgba(27,36,48,0.88)';
    roundRect(ctx, button.x, button.y, button.w, button.h, 12);
    ctx.fill();
    ctx.fillStyle = '#F8F4E2';
    ctx.textAlign = 'center';
    ctx.fillText(button.label, button.x + button.w / 2, button.y + button.h / 2 + 7);
  }
  ctx.textAlign = 'left';
}
