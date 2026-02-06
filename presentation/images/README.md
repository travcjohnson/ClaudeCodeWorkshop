# Presentation Images

This directory contains images for the Claude Code Workshop presentation.

## Current Status

✅ **SVG Placeholders Created** - High-quality SVG placeholders are currently being used in the presentation.

📋 **PNG Generation Available** - You can generate professional PNG images using the prompts in `generate-images.js`.

## Files

### SVG Placeholders (Currently in Use)
- `hero-bg.svg` - Abstract gradient background
- `community-vision.svg` - Community helping illustration
- `terminal-demo.svg` - Terminal interface mockup
- `trajectory-future.svg` - Growth trajectory visualization
- `gap-bridge.svg` - Bridge connecting basic to advanced AI
- `nano-banana-mascot.svg` - Nano Banana mascot character

### Screenshots (Already Generated)
- `screenshot-aurapath.png` - AuraPath AI website
- `screenshot-baptize.png` - Baptize America platform
- `screenshot-drboomgaarden.png` - Dr. Boomgaarden website

## Generating Professional PNG Images

### Option 1: Using DALL-E 3 (Recommended)

1. Run the prompts export script:
   ```bash
   node generate-prompts-export.js
   ```

2. Copy the prompts and paste them into:
   - ChatGPT Plus (https://chat.openai.com/) - Has DALL-E 3 integrated
   - OpenAI API (https://platform.openai.com/)

3. Download the generated images and save them to this directory with the correct filenames.

### Option 2: Using Midjourney

1. Run the prompts export script:
   ```bash
   node generate-prompts-export.js
   ```

2. The script outputs Midjourney-formatted prompts with proper aspect ratios.

3. Paste them into Midjourney Discord bot.

4. Download and save to this directory.

### Option 3: Using Stable Diffusion

1. Use the full prompts from `generate-images.js`

2. Generate locally or use services like:
   - DreamStudio (https://beta.dreamstudio.ai/)
   - Stable Diffusion Web UI

3. Download and save to this directory.

## Image Specifications

| Filename | Size | Purpose | Style |
|----------|------|---------|-------|
| hero-bg.png | 1920x1080 | Title slide background | Abstract, dark with orange glow |
| community-vision.png | 1920x1080 | Vision slide | Warm, community-focused, artistic |
| terminal-demo.png | 1920x1080 | Demo slides | Terminal interface, developer aesthetic |
| trajectory-future.png | 1920x1080 | Future trajectory | Abstract, upward motion, inspiring |
| gap-bridge.png | 1920x1080 | Opportunity slide | Abstract bridge, transformation |
| nano-banana-mascot.png | 800x800 | Mascot/icon | Cartoon, friendly, professional |

## Color Palette

All images use the presentation color scheme:
- **Primary Dark**: #0a0a0a
- **Secondary Dark**: #1a1a1a
- **Accent Orange**: #D97757
- **Text Gray**: #a0a0a0

## Usage in Presentation

The HTML presentation is already configured to use these images:
- SVG files work perfectly as placeholders
- Simply replace SVG files with PNG files of the same name
- No code changes needed - just drop in the PNG files

## Notes

- SVG files are vector graphics and scale perfectly at any size
- PNG files should be at least 1920x1080 for landscape images
- PNG files should be at least 800x800 for the mascot
- All images should maintain the dark theme aesthetic
- Opacity is set to 0.8 in CSS for better blending
