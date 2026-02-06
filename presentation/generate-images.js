const fs = require("fs");
const path = require("path");

// Image definitions with prompts
const images = [
  {
    filename: "hero-bg.png",
    prompt: "Abstract dark gradient background with subtle warm orange/terracotta light rays emanating from center. Size 1920x1080 pixels. Minimal, elegant, professional. Dark theme (#0a0a0a to #1a1010). No text. Smooth radial gradient with orange accent color #D97757 glowing from the center. Cinematic, atmospheric.",
  },
  {
    filename: "community-vision.png",
    prompt: "Warm illustration of diverse people helping each other in a community setting. Size 1920x1080 pixels. Soft warm lighting, hopeful feel. Semi-abstract artistic style, not photorealistic. Dark background (#0a0a0a) with warm accent colors using orange tones (#D97757). People connected, supporting each other. Gentle, inspiring, community-focused. Artistic interpretation, painterly style.",
  },
  {
    filename: "terminal-demo.png",
    prompt: "Stylized screenshot-style image of a dark terminal/code editor interface with colorful output text. Size 1920x1080 pixels. Professional software development aesthetic. Dark background (#000000 to #1a1a1a). Shows multiple lines of colorful terminal output suggesting parallel processing - green success messages, orange warnings, cyan info text. Clean monospace font. Modern developer tool interface. Terminal window with header dots (red, yellow, green). Code execution output visible.",
  },
  {
    filename: "trajectory-future.png",
    prompt: "Abstract visualization of upward trajectory and growth. Size 1920x1080 pixels. Glowing orange path (#D97757) moving upward through dark space (#0a0a0a). Minimal, futuristic, inspiring. Like a comet trail or energy beam going up and to the right. Smooth gradient effect. Particle effects along the path. Dark background with dramatic orange glow. Represents progress and advancement. Clean, modern, abstract.",
  },
  {
    filename: "gap-bridge.png",
    prompt: "Abstract illustration of a bridge connecting two sides of a gap or chasm. Size 1920x1080 pixels. One side dim and dark, other side glowing warm orange (#D97757). Represents crossing from basic AI usage to advanced capabilities. Dark background (#0a0a0a). Dramatic lighting with strong contrast. Bridge in the center connecting the two states. Modern, minimalist, symbolic. Shows transformation journey. Abstract geometric style.",
  },
  {
    filename: "nano-banana-mascot.png",
    prompt: "Fun, friendly cartoon banana character wearing a tiny construction hard hat, holding a wrench. Size 800x800 pixels. Cute mascot style for 'nano banana'. Clean lines, vibrant yellow banana (#FFD700) with the hard hat in orange/terracotta (#D97757). Smiling, happy, helpful character. Simple clean design. White or transparent background. Cartoon illustration style, friendly and approachable. The banana is standing upright, has a cute face, and looks like a helpful worker or builder. Professional mascot design.",
  },
];

async function generateImage(imageConfig, index) {
  const { filename, prompt } = imageConfig;
  const svgPath = path.join(__dirname, "images", filename.replace('.png', '.svg'));

  console.log(`\n[${index + 1}/${images.length}] Creating placeholder for ${filename}...`);
  console.log(`Prompt: ${prompt.substring(0, 100)}...`);

  try {
    const placeholderSvg = createPlaceholderSVG(filename, prompt);
    fs.writeFileSync(svgPath, placeholderSvg);
    console.log(`✓ Created SVG placeholder: ${filename.replace('.png', '.svg')}`);

    return { success: true, filename };
  } catch (error) {
    console.error(`✗ Error creating ${filename}:`, error.message);
    return { success: false, filename, error: error.message };
  }
}

function createPlaceholderSVG(filename, prompt) {
  const width = filename.includes('mascot') ? 800 : 1920;
  const height = filename.includes('mascot') ? 800 : 1080;

  // Create different placeholders based on filename
  if (filename === 'hero-bg.png') {
    return createHeroBg(width, height);
  } else if (filename === 'community-vision.png') {
    return createCommunityVision(width, height);
  } else if (filename === 'terminal-demo.png') {
    return createTerminalDemo(width, height);
  } else if (filename === 'trajectory-future.png') {
    return createTrajectory(width, height);
  } else if (filename === 'gap-bridge.png') {
    return createGapBridge(width, height);
  } else if (filename === 'nano-banana-mascot.png') {
    return createBananaMascot(width, height);
  }

  return createGenericPlaceholder(width, height, filename, prompt);
}

function createHeroBg(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="heroGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#D97757;stop-opacity:0.3" />
      <stop offset="50%" style="stop-color:#D97757;stop-opacity:0.1" />
      <stop offset="100%" style="stop-color:#0a0a0a;stop-opacity:1" />
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>
  <ellipse cx="${width/2}" cy="${height/2}" rx="${width*0.4}" ry="${height*0.4}" fill="url(#heroGrad)" opacity="0.8"/>
</svg>`;
}

function createCommunityVision(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>
  <circle cx="${width*0.3}" cy="${height*0.4}" r="60" fill="#D97757" opacity="0.6"/>
  <circle cx="${width*0.5}" cy="${height*0.5}" r="70" fill="#D97757" opacity="0.7"/>
  <circle cx="${width*0.7}" cy="${height*0.4}" r="60" fill="#D97757" opacity="0.6"/>
  <line x1="${width*0.3}" y1="${height*0.4}" x2="${width*0.5}" y2="${height*0.5}" stroke="#D97757" stroke-width="3" opacity="0.5"/>
  <line x1="${width*0.5}" y1="${height*0.5}" x2="${width*0.7}" y2="${height*0.4}" stroke="#D97757" stroke-width="3" opacity="0.5"/>
  <text x="50%" y="85%" text-anchor="middle" fill="#a0a0a0" font-family="Arial" font-size="20">Community Vision Placeholder</text>
</svg>`;
}

function createTerminalDemo(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#000000"/>
  <rect x="40" y="40" width="${width-80}" height="${height-80}" fill="#1a1a1a" rx="12"/>
  <rect x="40" y="40" width="${width-80}" height="40" fill="#2a2a2a" rx="12"/>
  <circle cx="70" cy="60" r="6" fill="#ff5f56"/>
  <circle cx="90" cy="60" r="6" fill="#ffbd2e"/>
  <circle cx="110" cy="60" r="6" fill="#27c93f"/>
  <text x="80" y="130" fill="#27c93f" font-family="monospace" font-size="16">$ claude "Process meeting notes"</text>
  <text x="80" y="160" fill="#a0a0a0" font-family="monospace" font-size="14">⏳ Reading files...</text>
  <text x="80" y="190" fill="#D97757" font-family="monospace" font-size="14">⚡ Parallel processing enabled</text>
  <text x="80" y="220" fill="#27c93f" font-family="monospace" font-size="14">✅ Analysis complete</text>
  <text x="80" y="250" fill="#00d4ff" font-family="monospace" font-size="14">📊 Generated summary</text>
</svg>`;
}

function createTrajectory(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="trajGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#D97757;stop-opacity:0.2" />
      <stop offset="100%" style="stop-color:#D97757;stop-opacity:0.9" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>
  <path d="M 200,${height-100} Q ${width/2},${height/2} ${width-200},200"
        stroke="url(#trajGrad)" stroke-width="8" fill="none" stroke-linecap="round"/>
  <circle cx="${width-200}" cy="200" r="20" fill="#D97757" opacity="0.9">
    <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`;
}

function createGapBridge(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>
  <rect x="0" y="${height*0.6}" width="${width*0.35}" height="${height*0.4}" fill="#1a1a1a" opacity="0.5"/>
  <rect x="${width*0.65}" y="${height*0.6}" width="${width*0.35}" height="${height*0.4}" fill="#D97757" opacity="0.3"/>
  <path d="M ${width*0.35},${height*0.6} Q ${width*0.5},${height*0.4} ${width*0.65},${height*0.6}"
        stroke="#D97757" stroke-width="6" fill="none"/>
  <text x="17%" y="80%" text-anchor="middle" fill="#606060" font-size="18">Basic AI</text>
  <text x="83%" y="80%" text-anchor="middle" fill="#D97757" font-size="18">Advanced AI</text>
</svg>`;
}

function createBananaMascot(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  <!-- Banana body -->
  <ellipse cx="${width/2}" cy="${height*0.55}" rx="120" ry="250" fill="#FFD700"/>
  <ellipse cx="${width/2}" cy="${height*0.55}" rx="80" ry="220" fill="#FFF44F"/>
  <!-- Hard hat -->
  <rect x="${width/2-80}" y="${height*0.2}" width="160" height="60" fill="#D97757" rx="10"/>
  <rect x="${width/2-100}" y="${height*0.26}" width="200" height="20" fill="#D97757"/>
  <!-- Face -->
  <circle cx="${width/2-40}" cy="${height*0.45}" r="12" fill="#000000"/>
  <circle cx="${width/2+40}" cy="${height*0.45}" r="12" fill="#000000"/>
  <path d="M ${width/2-30},${height*0.52} Q ${width/2},${height*0.56} ${width/2+30},${height*0.52}"
        stroke="#000000" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- Wrench -->
  <rect x="${width/2+80}" y="${height*0.6}" width="80" height="15" fill="#808080" rx="5" transform="rotate(45 ${width/2+120} ${height*0.6})"/>
  <text x="50%" y="95%" text-anchor="middle" fill="#606060" font-size="24" font-weight="bold">Nano Banana</text>
</svg>`;
}

function createGenericPlaceholder(width, height, filename, prompt) {
  const shortPrompt = prompt.substring(0, 100) + '...';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>
  <text x="50%" y="50%" text-anchor="middle" fill="#D97757" font-family="Arial" font-size="24">${filename}</text>
</svg>`;
}

async function generateAllImages() {
  console.log("=".repeat(60));
  console.log("Claude Code Workshop - Image Generation Script");
  console.log("=".repeat(60));
  console.log(`Total images to generate: ${images.length}`);
  console.log(`Output directory: ${path.join(__dirname, "images")}`);
  console.log("=".repeat(60));

  // Ensure images directory exists
  const imagesDir = path.join(__dirname, "images");
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
    console.log(`Created directory: ${imagesDir}`);
  }

  const results = [];

  // Generate images sequentially to avoid rate limits
  for (let i = 0; i < images.length; i++) {
    const result = await generateImage(images[i], i);
    results.push(result);

  }

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("GENERATION SUMMARY");
  console.log("=".repeat(60));

  const successful = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;

  console.log(`✓ Successful: ${successful}/${images.length}`);
  console.log(`✗ Failed: ${failed}/${images.length}`);

  if (failed > 0) {
    console.log("\nFailed images:");
    results
      .filter((r) => !r.success)
      .forEach((r) => {
        console.log(`  - ${r.filename}: ${r.error}`);
      });
  }

  console.log("\n" + "=".repeat(60));
  console.log("SVG PLACEHOLDERS CREATED");
  console.log("=".repeat(60));
  console.log("High-quality SVG placeholders have been created for all images.");
  console.log("These can be used directly in the presentation or replaced with PNG images.");
  console.log("\nTo generate actual PNG images from the prompts, you can use:");
  console.log("  • DALL-E 3 (OpenAI): https://platform.openai.com/");
  console.log("  • Midjourney: https://www.midjourney.com/");
  console.log("  • Stable Diffusion: https://stability.ai/");
  console.log("\nThe detailed prompts are saved in this script.");
  console.log("Run: node generate-prompts-export.js to get a formatted list of prompts.");
  console.log("=".repeat(60));
}

// Run the script
generateAllImages().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
