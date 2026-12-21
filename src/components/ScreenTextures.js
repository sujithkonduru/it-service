
import * as THREE from "three";

function roundedRect(ctx, x, y, width, height, radius, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawText(ctx, text, x, y, size = 18, color = "#F4F4F5", weight = 500) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Arial, sans-serif`;
  ctx.fillText(text, x, y);
}

function drawWebsiteUI() {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0B0B0D";
  ctx.fillRect(0, 0, 1200, 800);

  // Sidebar
  ctx.fillStyle = "#111114";
  ctx.fillRect(0, 0, 230, 800);
  ctx.fillStyle = "#EB5C29";
  ctx.fillRect(28, 30, 36, 36);
  roundedRect(ctx, 28, 30, 36, 36, 9, "#EB5C29");
  drawText(ctx, "S", 39, 55, 24, "#FFFFFF", 700);
  drawText(ctx, "STACKENZO", 76, 44, 22, "#FFFFFF", 700);
  drawText(ctx, "TECHNOLOGY", 77, 64, 10, "#9A9AA3", 600);

  drawText(ctx, "WORKSPACE", 28, 120, 12, "#777780", 700);

  const navItems = [
    ["Overview", 158],
    ["Projects", 210],
    ["Analytics", 262],
    ["Services", 314],
    ["Settings", 366],
  ];

  navItems.forEach(([label, y], index) => {
    if (index === 0) roundedRect(ctx, 15, y - 27, 200, 40, 9, "#29201D");
    ctx.fillStyle = index === 0 ? "#EB5C29" : "#777780";
    ctx.beginPath();
    ctx.arc(35, y - 8, 5, 0, Math.PI * 2);
    ctx.fill();
    drawText(ctx, label, 52, y, 16, index === 0 ? "#FFFFFF" : "#B7B7BF", 500);
  });

  // Main header
  drawText(ctx, "Overview", 270, 58, 30, "#FFFFFF", 700);
  drawText(ctx, "Welcome back. Here's what's happening.", 270, 88, 15, "#8F8F99");
  roundedRect(ctx, 1000, 35, 155, 40, 10, "#1B1B20");
  drawText(ctx, "●  Live workspace", 1014, 60, 13, "#F4F4F5", 500);

  // Hero project banner
  roundedRect(ctx, 270, 120, 885, 170, 16, "#19191E");
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(270, 120, 885, 170, 16);
  ctx.clip();

  const gradient = ctx.createLinearGradient(650, 120, 1155, 290);
  gradient.addColorStop(0, "#241713");
  gradient.addColorStop(1, "#4C2418");
  ctx.fillStyle = gradient;
  ctx.fillRect(650, 120, 505, 170);

  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle = `rgba(235,92,41,${0.12 + i * 0.015})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(970, 210, 30 + i * 22, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawText(ctx, "BUILD. CONNECT. INNOVATE.", 305, 165, 13, "#FF9A70", 700);
  drawText(ctx, "Technology that", 305, 207, 29, "#FFFFFF", 700);
  drawText(ctx, "moves you forward.", 305, 241, 29, "#FFFFFF", 700);
  drawText(ctx, "Web • Mobile • Embedded • AI", 305, 266, 14, "#B8B3B1");
  ctx.restore();

  // Stat cards
  const stats = [
    ["ACTIVE PROJECTS", "12", "+ 3 this month"],
    ["DEPLOYMENTS", "28", "All systems healthy"],
    ["UPTIME", "99.9%", "Across environments"],
  ];

  stats.forEach(([label, value, note], i) => {
    const x = 270 + i * 300;
    roundedRect(ctx, x, 315, 285, 125, 13, "#17171B");
    drawText(ctx, label, x + 18, 345, 12, "#92929C", 700);
    drawText(ctx, value, x + 18, 386, 29, "#FFFFFF", 700);
    drawText(ctx, note, x + 18, 417, 13, "#EB8A63");
  });

  // Project table
  roundedRect(ctx, 270, 460, 885, 300, 14, "#17171B");
  drawText(ctx, "Recent projects", 292, 496, 20, "#FFFFFF", 700);
  drawText(ctx, "VIEW ALL  →", 1040, 496, 12, "#EB8A63", 700);

  ctx.strokeStyle = "#2B2B31";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(290, 520);
  ctx.lineTo(1135, 520);
  ctx.stroke();

  drawText(ctx, "PROJECT", 292, 548, 12, "#777780", 700);
  drawText(ctx, "STATUS", 730, 548, 12, "#777780", 700);
  drawText(ctx, "PROGRESS", 900, 548, 12, "#777780", 700);

  const projects = [
    ["Enterprise Dashboard", "Live", 0.86],
    ["Mobile Experience", "In progress", 0.62],
    ["IoT Monitoring", "Testing", 0.74],
    ["AI Vision Platform", "Live", 0.92],
  ];

  projects.forEach(([name, status, progress], i) => {
    const y = 588 + i * 43;
    drawText(ctx, name, 292, y, 15, "#E7E7EA", 500);

    roundedRect(ctx, 730, y - 18, 115, 27, 7, status === "Live" ? "#173126" : "#2B211C");
    drawText(ctx, status, 742, y, 12, status === "Live" ? "#79E0A4" : "#F0A078", 600);

    roundedRect(ctx, 900, y - 13, 155, 7, 4, "#34343B");
    roundedRect(ctx, 900, y - 13, 155 * progress, 7, 4, "#EB5C29");
    drawText(ctx, `${Math.round(progress * 100)}%`, 1065, y - 5, 12, "#C7C7CE");
  });

  return canvas;
}

function drawMobileUI() {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 960;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0B0B0D";
  ctx.fillRect(0, 0, 480, 960);

  // App header
  roundedRect(ctx, 26, 26, 42, 42, 12, "#EB5C29");
  drawText(ctx, "S", 39, 56, 27, "#FFFFFF", 700);
  drawText(ctx, "Stackenzo", 82, 45, 23, "#FFFFFF", 700);
  drawText(ctx, "TECHNOLOGY", 83, 64, 10, "#9C9CA4", 600);

  roundedRect(ctx, 390, 28, 54, 42, 13, "#1D1D22");
  drawText(ctx, "●", 409, 55, 18, "#EB5C29", 700);

  drawText(ctx, "Good morning,", 28, 125, 21, "#B4B4BD");
  drawText(ctx, "Thoufiq 👋", 28, 165, 35, "#FFFFFF", 700);
  drawText(ctx, "Your workspace at a glance.", 28, 196, 15, "#898993");

  // Main orange feature card
  const heroGradient = ctx.createLinearGradient(20, 225, 450, 440);
  heroGradient.addColorStop(0, "#E95525");
  heroGradient.addColorStop(1, "#7B2C16");
  roundedRect(ctx, 24, 230, 432, 205, 22, heroGradient);

  drawText(ctx, "YOUR DIGITAL WORLD", 48, 273, 13, "#FFE0D0", 700);
  drawText(ctx, "Everything, connected.", 48, 316, 24, "#FFFFFF", 700);
  drawText(ctx, "Projects, insights and services", 48, 346, 14, "#FFE4D8");
  drawText(ctx, "in one place.", 48, 367, 14, "#FFE4D8");

  roundedRect(ctx, 48, 389, 138, 30, 9, "#FFFFFF");
  drawText(ctx, "Open workspace  →", 59, 409, 12, "#9A3518", 700);

  // Summary
  drawText(ctx, "Your overview", 28, 484, 22, "#FFFFFF", 700);

  const cards = [
    ["12", "Projects", "#EB5C29"],
    ["28", "Deployments", "#7A9EFF"],
  ];

  cards.forEach(([value, label, accent], i) => {
    const x = 24 + i * 220;
    roundedRect(ctx, x, 505, 208, 125, 16, "#19191E");
    roundedRect(ctx, x + 17, 522, 34, 34, 10, accent);
    drawText(ctx, "↗", x + 26, 546, 20, "#FFFFFF", 700);
    drawText(ctx, value, x + 17, 590, 27, "#FFFFFF", 700);
    drawText(ctx, label, x + 17, 614, 13, "#A4A4AD");
  });

  // Recent activity
  drawText(ctx, "Recent activity", 28, 681, 22, "#FFFFFF", 700);

  const activity = [
    ["Website deployment", "Completed successfully", "✓"],
    ["Mobile app update", "Version 1.4 released", "↗"],
    ["IoT monitoring", "Devices connected", "●"],
  ];

  activity.forEach(([title, subtitle, symbol], i) => {
    const y = 708 + i * 74;
    roundedRect(ctx, 24, y, 432, 62, 13, "#19191E");
    roundedRect(ctx, 38, y + 13, 36, 36, 10, "#30201A");
    drawText(ctx, symbol, 49, y + 37, 18, "#EB5C29", 700);
    drawText(ctx, title, 88, y + 25, 14, "#F4F4F5", 600);
    drawText(ctx, subtitle, 88, y + 45, 11, "#9696A0");
  });

  // Bottom navigation
  roundedRect(ctx, 24, 934, 432, 1, 1, "#303036");
  drawText(ctx, "⌂", 76, 956, 23, "#EB5C29", 700);
  drawText(ctx, "◉", 181, 956, 21, "#8D8D97", 700);
  drawText(ctx, "▣", 286, 956, 21, "#8D8D97", 700);
  drawText(ctx, "○", 390, 956, 21, "#8D8D97", 700);

  return canvas;
}

export function createWebsiteTexture() {
  const canvas = drawWebsiteUI();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createMobileAppTexture() {
  const canvas = drawMobileUI();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
