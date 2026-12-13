// The painted dawn harbour: layered sky, harbour silhouettes, layered
// water with lantern reflection, a big fisher silhouette in a boat, a bent
// rod, one vermilion lantern and one hero fish. All drawn in code.

import { skyColours } from './tide-moon-weather.js';

export const WATERLINE = 528;
export const INK = '#1B2430';
export const VERMILION = '#E4572E';
export const PAPER = '#E8D9B0';

export function drawDawnHarbour(ctx, view, time) {
  const sky = skyColours(view.minutes);
  const grad = ctx.createLinearGradient(0, 56, 0, WATERLINE);
  grad.addColorStop(0, sky.top);
  grad.addColorStop(0.55, sky.mid);
  grad.addColorStop(1, sky.low);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 56, 1280, WATERLINE - 56);

  drawSun(ctx, sky.sun);
  drawCloudBands(ctx, time);
  drawFarHarbour(ctx, view.groundIndex);
  drawWater(ctx, view, time);
}

function drawSun(ctx, sunT) {
  const x = 520 + sunT * 520;
  const y = 470 - Math.sin(sunT * Math.PI) * 300;
  const glow = ctx.createRadialGradient(x, y, 10, x, y, 190);
  glow.addColorStop(0, 'rgba(255,214,140,0.95)');
  glow.addColorStop(0.25, 'rgba(255,190,110,0.45)');
  glow.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 200, y - 200, 400, 400);
  ctx.fillStyle = '#FFE3A8';
  ctx.beginPath();
  ctx.arc(x, y, 44, 0, Math.PI * 2);
  ctx.fill();
}

function drawCloudBands(ctx, time) {
  ctx.fillStyle = 'rgba(255,240,214,0.5)';
  const bands = [
    { y: 150, w: 340, speed: 4 },
    { y: 215, w: 460, speed: 2.5 },
    { y: 300, w: 280, speed: 5 },
  ];
  for (const band of bands) {
    const x = ((time * band.speed) % 1500) - 220;
    ctx.beginPath();
    ctx.ellipse(x, band.y, band.w / 2, 17, 0, 0, Math.PI * 2);
    ctx.ellipse(x + band.w * 0.28, band.y + 13, band.w / 3, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFarHarbour(ctx, groundIndex) {
  ctx.fillStyle = 'rgba(27,36,48,0.55)';
  // Distant headland.
  ctx.beginPath();
  ctx.moveTo(0, WATERLINE);
  ctx.lineTo(0, 452);
  ctx.quadraticCurveTo(240, 402, 470, 452);
  ctx.quadraticCurveTo(700, 492, 960, 458);
  ctx.quadraticCurveTo(1140, 430, 1280, 466);
  ctx.lineTo(1280, WATERLINE);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = INK;
  if (groundIndex === 5 || groundIndex === 8) drawLighthouse(ctx, 862, WATERLINE);
  if (groundIndex === 3) drawMangroves(ctx);
  if (groundIndex === 2 || groundIndex === 7) drawReefHeads(ctx);
  if (groundIndex === 0) drawPierPosts(ctx, groundIndex);
  drawMooredBoats(ctx);
}

function drawLighthouse(ctx, x, baseY) {
  ctx.fillRect(x - 17, baseY - 252, 34, 252);
  ctx.fillStyle = '#E8D9B0';
  ctx.fillRect(x - 17, baseY - 210, 34, 30);
  ctx.fillRect(x - 17, baseY - 140, 34, 30);
  ctx.fillStyle = INK;
  ctx.fillRect(x - 24, baseY - 282, 48, 32);
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 282);
  ctx.lineTo(x, baseY - 318);
  ctx.lineTo(x + 30, baseY - 282);
  ctx.closePath();
  ctx.fill();
  const beam = ctx.createLinearGradient(x, baseY - 266, x - 420, baseY - 200);
  beam.addColorStop(0, 'rgba(255,227,168,0.5)');
  beam.addColorStop(1, 'rgba(255,227,168,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(x - 8, baseY - 274);
  ctx.lineTo(x - 430, baseY - 168);
  ctx.lineTo(x - 430, baseY - 96);
  ctx.lineTo(x - 8, baseY - 258);
  ctx.closePath();
  ctx.fill();
}

function drawMangroves(ctx) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  for (let i = 0; i < 7; i++) {
    const x = 560 + i * 62;
    ctx.beginPath();
    ctx.moveTo(x, WATERLINE + 26);
    ctx.quadraticCurveTo(x + 14, WATERLINE - 70, x - 8, WATERLINE - 138);
    ctx.stroke();
    ctx.fillStyle = 'rgba(46,94,72,0.9)';
    ctx.beginPath();
    ctx.ellipse(x - 6, WATERLINE - 158, 58, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
  }
}

function drawReefHeads(ctx) {
  ctx.fillStyle = 'rgba(27,36,48,0.85)';
  for (const [x, w, h] of [[590, 120, 42], [760, 90, 30], [880, 64, 24]]) {
    ctx.beginPath();
    ctx.ellipse(x, WATERLINE + 4, w / 2, h / 2, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }
}

function drawPierPosts(ctx, groundIndex) {
  ctx.fillStyle = INK;
  const startX = groundIndex === 0 ? 40 : 690;
  for (let i = 0; i < 5; i++) {
    const x = startX + i * 54;
    ctx.fillRect(x, WATERLINE - 66, 11, 118);
  }
  ctx.fillRect(startX - 14, WATERLINE - 78, 270, 13);
}

function drawMooredBoats(ctx) {
  ctx.fillStyle = 'rgba(27,36,48,0.8)';
  for (const [x, s] of [[700, 0.7], [812, 0.55]]) {
    ctx.beginPath();
    ctx.moveTo(x - 52 * s, WATERLINE - 6);
    ctx.lineTo(x + 52 * s, WATERLINE - 6);
    ctx.lineTo(x + 34 * s, WATERLINE + 16 * s);
    ctx.lineTo(x - 34 * s, WATERLINE + 16 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x - 2, WATERLINE - 66 * s, 4, 62 * s);
  }
}

function drawWater(ctx, view, time) {
  const grad = ctx.createLinearGradient(0, WATERLINE, 0, 800);
  grad.addColorStop(0, view.ground.water);
  grad.addColorStop(0.35, '#1E5E7E');
  grad.addColorStop(1, '#123B4F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, WATERLINE, 1280, 800 - WATERLINE);

  // Sun path and lantern reflection: broken warm dashes on the water.
  for (let i = 0; i < 46; i++) {
    const y = WATERLINE + 14 + i * 5.6;
    const spread = 26 + i * 4.4;
    const x = 640 + Math.sin(time * 1.4 + i * 1.7) * spread * 0.35;
    ctx.fillStyle = 'rgba(255,205,130,' + (0.34 - i * 0.005) + ')';
    ctx.fillRect(x - spread / 2, y, spread, 3);
  }
  for (let i = 0; i < 26; i++) {
    const y = WATERLINE + 34 + i * 8;
    const x = 318 + Math.sin(time * 2 + i * 2.3) * (10 + i * 1.5);
    ctx.fillStyle = 'rgba(228,87,46,' + (0.5 - i * 0.016) + ')';
    ctx.fillRect(x - 16 - i * 1.2, y, 32 + i * 2.4, 4);
  }

  // Wavelets.
  ctx.strokeStyle = 'rgba(232,244,246,0.35)';
  ctx.lineWidth = 2.5;
  for (let row = 0; row < 7; row++) {
    const y = WATERLINE + 26 + row * 36;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 32) {
      const yy = y + Math.sin(x * 0.02 + time * 1.6 + row * 1.3) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

// The boat, the fisher and the lantern: big silhouettes on the left.
export function drawBoatAndFisher(ctx, view, time) {
  const bob = Math.sin(time * 1.3) * 4;
  const baseY = 646 + bob;
  ctx.save();
  ctx.translate(0, bob);

  // Hull.
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(58, 618);
  ctx.quadraticCurveTo(210, 664, 392, 612);
  ctx.lineTo(356, 668);
  ctx.quadraticCurveTo(210, 700, 96, 670);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8E5A34';
  ctx.fillRect(70, 610, 310, 12);
  ctx.fillStyle = PAPER;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(view.boatName.toUpperCase(), 118, 650);

  // Lantern post at the bow: the one vermilion light.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(356, 614);
  ctx.lineTo(356, 492);
  ctx.quadraticCurveTo(356, 466, 384, 466);
  ctx.stroke();
  drawLantern(ctx, 392, 492, time);

  // Fisher silhouette, leaning into the rod.
  const lean = view.lean || 0;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineWidth = 27;
  ctx.beginPath(); // legs
  ctx.moveTo(196, 612);
  ctx.lineTo(176, 548);
  ctx.lineTo(212 + lean * 18, 478);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(238, 612);
  ctx.lineTo(246, 546);
  ctx.lineTo(212 + lean * 18, 478);
  ctx.stroke();
  ctx.lineWidth = 34;
  ctx.beginPath(); // torso
  ctx.moveTo(212 + lean * 18, 478);
  ctx.lineTo(246 + lean * 30, 402);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); // head
  ctx.arc(258 + lean * 32, 374, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); // conical hat
  ctx.moveTo(206 + lean * 32, 362);
  ctx.lineTo(264 + lean * 32, 322);
  ctx.lineTo(318 + lean * 32, 364);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = VERMILION;
  ctx.fillRect(232 + lean * 30, 408, 34, 13); // sash, the second vermilion note
  ctx.restore();
  return { x: 292 + lean * 34, y: 424 + bob, baseY };
}

export function drawLantern(ctx, x, y, time) {
  const flicker = 0.9 + Math.sin(time * 7) * 0.06 + Math.sin(time * 13.7) * 0.04;
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 96 * flicker);
  glow.addColorStop(0, 'rgba(255,170,80,0.85)');
  glow.addColorStop(0.4, 'rgba(228,87,46,0.35)');
  glow.addColorStop(1, 'rgba(228,87,46,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 110, y - 110, 220, 220);
  ctx.fillStyle = INK;
  ctx.fillRect(x - 17, y - 30, 34, 8);
  ctx.fillRect(x - 17, y + 22, 34, 8);
  ctx.fillStyle = VERMILION;
  ctx.beginPath();
  ctx.ellipse(x, y, 19, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFD98A';
  ctx.beginPath();
  ctx.ellipse(x, y, 9, 15, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Bent rod from the fisher's hands to the fish: bend grows with tension.
export function drawBentRodAndLine(ctx, hand, fishPoint, tension, rodAngle) {
  const tipX = hand.x + 250 - tension * 120 + rodAngle * 70;
  const tipY = hand.y - 205 + tension * 105;
  ctx.strokeStyle = '#3A2A1C';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hand.x - 34, hand.y + 26);
  ctx.quadraticCurveTo(hand.x + 130, hand.y - 150, tipX, tipY);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(27,36,48,0.9)';
  ctx.lineWidth = 10;
  ctx.beginPath(); // arms to the grip
  ctx.moveTo(hand.x - 44, hand.y - 22);
  ctx.lineTo(hand.x + 6, hand.y + 4);
  ctx.stroke();
  // The line: from rod tip to the fish, sagging when slack, straight in red.
  const sag = Math.max(0, 0.5 - tension) * 160;
  for (const [style, width] of [['rgba(27,36,48,0.85)', 5.5], [tension > 0.82 ? '#FF6B4A' : '#F8F4E2', 3]]) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.quadraticCurveTo(
      (tipX + fishPoint.x) / 2,
      (tipY + fishPoint.y) / 2 + sag,
      fishPoint.x,
      fishPoint.y,
    );
    ctx.stroke();
  }
  return { tipX, tipY };
}

export function drawBobber(ctx, x, y, sunk, time) {
  const bobY = y + Math.sin(time * 3) * 3 + (sunk ? 14 : 0);
  ctx.strokeStyle = 'rgba(248,244,226,0.9)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(x, bobY + 8, 30 + Math.sin(time * 2.4) * 5, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = VERMILION;
  ctx.beginPath();
  ctx.arc(x, bobY, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F8F4E2';
  ctx.beginPath();
  ctx.arc(x, bobY, 13, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillRect(x - 2, bobY - 26, 4, 15);
}

// One hero fish, drawn large enough to read at 768x480.
export function drawLeapingFish(ctx, x, y, length, species, angle, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(flip ? -1 : 1, 1);
  const L = length;
  const H = length * (species.pattern === 'flat' ? 0.38 : species.pattern === 'long' ? 0.18 : 0.29);

  // Tail.
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(-L * 0.42, 0);
  ctx.lineTo(-L * 0.66, -H * 0.95);
  ctx.quadraticCurveTo(-L * 0.56, 0, -L * 0.66, H * 0.95);
  ctx.closePath();
  ctx.fill();
  if (species.pattern === 'sail') {
    ctx.beginPath();
    ctx.moveTo(-L * 0.3, -H * 0.4);
    ctx.quadraticCurveTo(0, -H * 2.1, L * 0.34, -H * 0.35);
    ctx.quadraticCurveTo(0, -H * 0.75, -L * 0.3, -H * 0.4);
    ctx.fill();
  }
  if (species.pattern === 'shark') {
    ctx.beginPath();
    ctx.moveTo(-L * 0.05, -H * 0.45);
    ctx.lineTo(L * 0.08, -H * 1.5);
    ctx.lineTo(L * 0.22, -H * 0.4);
    ctx.closePath();
    ctx.fill();
  }

  // Dorsal fin.
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(-L * 0.18, -H * 0.72);
  ctx.quadraticCurveTo(L * 0.02, -H * 1.45, L * 0.2, -H * 0.62);
  ctx.quadraticCurveTo(0, -H * 0.85, -L * 0.18, -H * 0.72);
  ctx.fill();

  // Body.
  const bodyGrad = ctx.createLinearGradient(0, -H, 0, H);
  bodyGrad.addColorStop(0, species.body);
  bodyGrad.addColorStop(0.62, species.body);
  bodyGrad.addColorStop(1, species.belly);
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-L * 0.46, 0);
  ctx.quadraticCurveTo(-L * 0.1, -H, L * 0.3, -H * 0.62);
  ctx.quadraticCurveTo(L * 0.52, -H * 0.2, L * 0.54, 0);
  ctx.quadraticCurveTo(L * 0.52, H * 0.28, L * 0.28, H * 0.66);
  ctx.quadraticCurveTo(-L * 0.12, H, -L * 0.46, 0);
  ctx.fill();

  drawFishPattern(ctx, species, L, H);

  // Pectoral fin, gill, eye, mouth where the hook sits.
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(L * 0.12, H * 0.25);
  ctx.quadraticCurveTo(L * 0.02, H * 0.95, -L * 0.14, H * 0.72);
  ctx.quadraticCurveTo(L * 0.02, H * 0.4, L * 0.12, H * 0.25);
  ctx.fill();
  ctx.strokeStyle = 'rgba(27,36,48,0.55)';
  ctx.lineWidth = Math.max(3, L * 0.012);
  ctx.beginPath();
  ctx.arc(L * 0.3, 0, H * 0.62, -1.1, 1.1);
  ctx.stroke();
  ctx.fillStyle = '#F8F4E2';
  ctx.beginPath();
  ctx.arc(L * 0.4, -H * 0.22, H * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(L * 0.42, -H * 0.22, H * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(3, L * 0.014);
  ctx.beginPath();
  ctx.arc(L * 0.5, H * 0.12, H * 0.16, 0.4, 2.2);
  ctx.stroke();
  if (species.pattern === 'whiskers') {
    ctx.lineWidth = Math.max(2.5, L * 0.01);
    for (const dy of [-0.05, 0.18]) {
      ctx.beginPath();
      ctx.moveTo(L * 0.52, H * dy);
      ctx.quadraticCurveTo(L * 0.72, H * (dy + 0.25), L * 0.8, H * (dy + 0.55));
      ctx.stroke();
    }
  }
  if (species.pattern === 'lantern' && L > 150) drawLantern(ctx, L * 0.62, -H * 0.7, 1.2);
  ctx.restore();
  return { mouthX: x + Math.cos(angle) * L * 0.54 * (flip ? -1 : 1), mouthY: y + Math.sin(angle) * L * 0.54 };
}

function drawFishPattern(ctx, species, L, H) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-L * 0.46, 0);
  ctx.quadraticCurveTo(-L * 0.1, -H, L * 0.3, -H * 0.62);
  ctx.quadraticCurveTo(L * 0.52, -H * 0.2, L * 0.54, 0);
  ctx.quadraticCurveTo(L * 0.52, H * 0.28, L * 0.28, H * 0.66);
  ctx.quadraticCurveTo(-L * 0.12, H, -L * 0.46, 0);
  ctx.clip();
  if (species.pattern === 'bars') {
    ctx.fillStyle = 'rgba(27,36,48,0.4)';
    for (let i = 0; i < 5; i++) ctx.fillRect(-L * 0.34 + i * L * 0.16, -H, L * 0.07, H * 2);
  } else if (species.pattern === 'spots') {
    ctx.fillStyle = 'rgba(27,36,48,0.45)';
    const spots = [[-0.3, -0.3], [-0.12, 0.15], [0.02, -0.42], [0.16, 0.05], [-0.2, 0.42], [0.28, -0.3]];
    for (const [sx, sy] of spots) {
      ctx.beginPath();
      ctx.arc(sx * L, sy * H, H * 0.16, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species.pattern === 'stripe') {
    ctx.fillStyle = 'rgba(248,244,226,0.65)';
    ctx.fillRect(-L * 0.46, -H * 0.14, L, H * 0.28);
    ctx.fillStyle = species.fin;
    ctx.fillRect(-L * 0.46, -H * 0.52, L, H * 0.16);
  }
  ctx.restore();
}

export function drawSplash(ctx, x, y, scale, time) {
  ctx.strokeStyle = 'rgba(248,250,246,0.92)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (0.12 + i * 0.095);
    const len = scale * (0.55 + 0.45 * Math.sin(time * 9 + i * 1.9) ** 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(a) * len * 0.6,
      y + Math.sin(a) * len,
      x + Math.cos(a) * len,
      y + Math.sin(a) * len * 0.35 + 16,
    );
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(248,250,246,0.95)';
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * (0.08 + (i % 8) * 0.11);
    const r = scale * (0.7 + (i % 5) * 0.14);
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.72, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(248,250,246,0.8)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(x, y + 10, scale * 1.15, scale * 0.24, 0, 0, Math.PI * 2);
  ctx.stroke();
}
