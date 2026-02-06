// Export prompts for use with external AI image generators

const prompts = [
  {
    filename: "hero-bg.png",
    size: "1920x1080",
    prompt: "Abstract dark gradient background with subtle warm orange/terracotta light rays emanating from center. Size 1920x1080 pixels. Minimal, elegant, professional. Dark theme (#0a0a0a to #1a1010). No text. Smooth radial gradient with orange accent color #D97757 glowing from the center. Cinematic, atmospheric.",
  },
  {
    filename: "community-vision.png",
    size: "1920x1080",
    prompt: "Warm illustration of diverse people helping each other in a community setting. Size 1920x1080 pixels. Soft warm lighting, hopeful feel. Semi-abstract artistic style, not photorealistic. Dark background (#0a0a0a) with warm accent colors using orange tones (#D97757). People connected, supporting each other. Gentle, inspiring, community-focused. Artistic interpretation, painterly style.",
  },
  {
    filename: "terminal-demo.png",
    size: "1920x1080",
    prompt: "Stylized screenshot-style image of a dark terminal/code editor interface with colorful output text. Size 1920x1080 pixels. Professional software development aesthetic. Dark background (#000000 to #1a1a1a). Shows multiple lines of colorful terminal output suggesting parallel processing - green success messages, orange warnings, cyan info text. Clean monospace font. Modern developer tool interface. Terminal window with header dots (red, yellow, green). Code execution output visible.",
  },
  {
    filename: "trajectory-future.png",
    size: "1920x1080",
    prompt: "Abstract visualization of upward trajectory and growth. Size 1920x1080 pixels. Glowing orange path (#D97757) moving upward through dark space (#0a0a0a). Minimal, futuristic, inspiring. Like a comet trail or energy beam going up and to the right. Smooth gradient effect. Particle effects along the path. Dark background with dramatic orange glow. Represents progress and advancement. Clean, modern, abstract.",
  },
  {
    filename: "gap-bridge.png",
    size: "1920x1080",
    prompt: "Abstract illustration of a bridge connecting two sides of a gap or chasm. Size 1920x1080 pixels. One side dim and dark, other side glowing warm orange (#D97757). Represents crossing from basic AI usage to advanced capabilities. Dark background (#0a0a0a). Dramatic lighting with strong contrast. Bridge in the center connecting the two states. Modern, minimalist, symbolic. Shows transformation journey. Abstract geometric style.",
  },
  {
    filename: "nano-banana-mascot.png",
    size: "800x800",
    prompt: "Fun, friendly cartoon banana character wearing a tiny construction hard hat, holding a wrench. Size 800x800 pixels. Cute mascot style for 'nano banana'. Clean lines, vibrant yellow banana (#FFD700) with the hard hat in orange/terracotta (#D97757). Smiling, happy, helpful character. Simple clean design. White or transparent background. Cartoon illustration style, friendly and approachable. The banana is standing upright, has a cute face, and looks like a helpful worker or builder. Professional mascot design.",
  },
];

console.log("=".repeat(70));
console.log("CLAUDE CODE WORKSHOP - IMAGE GENERATION PROMPTS");
console.log("=".repeat(70));
console.log("\nCopy these prompts to DALL-E, Midjourney, or Stable Diffusion:\n");

prompts.forEach((img, index) => {
  console.log(`${index + 1}. ${img.filename} (${img.size})`);
  console.log("-".repeat(70));
  console.log(img.prompt);
  console.log("\n");
});

console.log("=".repeat(70));
console.log("MIDJOURNEY FORMAT (add --ar 16:9 for landscape, --ar 1:1 for mascot)");
console.log("=".repeat(70));
console.log("\nFor Midjourney, use these shortened prompts:\n");

prompts.forEach((img, index) => {
  const ar = img.size === "800x800" ? "--ar 1:1" : "--ar 16:9";
  const shortened = img.prompt.split('.').slice(0, 3).join('. ');
  console.log(`${index + 1}. /imagine ${shortened} ${ar} --v 6`);
  console.log("\n");
});

console.log("=".repeat(70));
