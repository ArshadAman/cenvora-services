# Cenvora Design System Specification

Welcome to the **Cenvora Design System**. This specification serves as a comprehensive visual and technical reference for creating consistent, premium, and cohesive user interfaces across all Cenvora products and sub-products. 

Cenvora uses an **AI-First, Glassmorphic, Premium Dark-Mode** design aesthetic built for responsiveness, clarity, and visual delight.

---

## 🎨 1. Core Visual Philosophy

Cenvora’s design identity rests on three primary design pillars:
*   **Deep Dark Space**: All user interfaces are set against a pure black background (`#000000`) with high-contrast text and glowing boundaries to reduce eye strain and look exceptionally modern.
*   **Glassmorphism & Depth**: Surfaces use semi-transparent backdrops (`rgba(20,20,20,0.6)`) with heavy blurs (`backdrop-filter: blur(12px)`) and fine borders (`rgba(255,255,255,0.08)`) to establish layers of depth.
*   **Vibrant accents & Glows**: Active UI elements emit micro-glows, using smooth cyan-to-purple and blue-to-purple gradients that pulse and shimmer.

---

## 🔠 2. Typography

Cenvora utilizes two distinct Google Fonts to create a clear visual hierarchy:

| Font Role | Font Family | Character | Best Use Case |
| :--- | :--- | :--- | :--- |
| **Headings** | `'Outfit', sans-serif` | Clean, geometric, stylish | `h1`, `h2`, `h3`, page headers, dashboard metrics |
| **Body & UI** | `'Inter', sans-serif` | Highly legible, neutral, balanced | Body text, tables, form inputs, button text, sidebars |

### Typography Utility Classes
*   **Hero Headlines (`.text-headline`)**:
    ```css
    font-size: 4rem;
    line-height: 1.1;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #ffffff;
    ```
*   **Subheadings (`.text-subhead`)**:
    ```css
    font-size: 1.25rem;
    font-weight: 300;
    color: #a1a1aa; /* Zinc-400 */
    letter-spacing: -0.01em;
    ```

---

## 🎨 3. Color Palette

Cenvora avoids generic colors, preferring deep grays, rich black, and vibrant neon gradients.

### Brand Gradients
*   **Primary Action Gradient (Cyan to Purple)**:
    - Left Color: `#06b6d4` (Cyan-500)
    - Right Color: `#8b5cf6` (Purple-500)
    - Angle: `135deg`
    - Hover variation: `#22d3ee` (Cyan-400) to `#a78bfa` (Purple-400)
*   **Landing Page Action Gradient (Blue to Indigo)**:
    - Angle: `135deg`
    - Colors: `#3b82f6` (0%), `#8b5cf6` (50%), `#6366f1` (100%)

### Solid & Surface Colors
```
Primary Background    : #000000 (Pure Black)
Card Background       : rgba(20, 20, 20, 0.6) (Translucent Dark Gray)
Card Hover Background : rgba(30, 30, 30, 0.8) (Brighter Translucent Gray)
Input Background      : #151515 (Neutral Pitch Gray)
Text Base (High)      : #ffffff (Pure White)
Text Base (Medium)    : #f5f5f7 (Apple Neutral White)
Text Muted (Low)      : #a1a1aa (Zinc-400)
Borders (Subtle)      : rgba(255, 255, 255, 0.08)
Borders (Active)      : rgba(255, 255, 255, 0.20)
```

---

## 🎛️ 4. Layout & Grid Systems

### Grid Background Pattern (`.bg-grid`)
Gives workspaces a blueprint/grid texture, fading out at the bottom using masking:
```css
.bg-grid {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
}
```

### Dashboard Bento Grid
For modern dashboards, arrange elements into cohesive bento items using CSS grids or flex boxes. All cells must utilize the `.bento-card` utility.

---

## 🧱 5. Component Styleguide

Use these standardized components to maintain visual alignment across sub-products:

### 1. Bento Card (`.bento-card`)
A glassmorphic card container designed to hold statistics, graphs, or actions.
```css
.bento-card {
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2); 
  transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  overflow: hidden;
  position: relative;
}

.bento-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  background: rgba(30, 30, 30, 0.8);
}
```

### 2. Primary Button (`.btn-primary`)
Used for primary calls to action (e.g., Save, Submit, Upgrade).
```css
.btn-primary {
  background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%);
  color: #ffffff;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  cursor: pointer;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #22d3ee 0%, #a78bfa 100%);
  transform: translateY(-1px);
}
```

### 3. Secondary Button (`.btn-secondary`)
Used for secondary actions (e.g., Cancel, Go Back, Reset).
```css
.btn-secondary {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #e5e5e5;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  padding: 12px 24px;
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}
```

### 4. Glass Sidebar (`.glass-sidebar`)
Translucent fixed navigation panel.
```css
.glass-sidebar {
  background: rgba(10, 10, 10, 0.6);
  backdrop-filter: saturate(180%) blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.08); 
}
```

### 5. Input Fields (`.input-field` / Tailwind mix)
Consistent styling for text, password, dropdowns, and date inputs.
```css
.input-field {
  width: 100%;
  background-color: #151515;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px; /* 12px / xl */
  padding: 10px 16px;
  color: #ffffff;
  outline: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.input-field::placeholder {
  color: #6b7280; /* Gray-500 */
}

.input-field:focus {
  border-color: #06b6d4; /* Cyan-500 */
  box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.25);
}
```

*For `<select>` elements, disable standard browser arrows and replace with a custom SVG arrow centered to the right:*
```css
select.input-field {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.25rem;
  padding-right: 2.5rem;
}
```

---

## 🎬 6. Motion, Animation & Shimmer Tokens

Micro-animations make the Cenvora experience feel responsive and "alive."

### 1. Float Animation (`.float-animation`)
Ideal for dashboard cards, banners, or floating AI widgets.
```css
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(2deg);
  }
}

.float-animation {
  animation: float 6s ease-in-out infinite;
}
```

### 2. Pulse Glow (`.pulse-glow`)
Surrounds high-priority components with a soft cyan-to-purple glowing shadow.
```css
@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(59, 130, 246, 0.6), 0 0 40px rgba(147, 51, 234, 0.4);
  }
}

.pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}
```

### 3. Text Shimmer (`.text-shimmer`)
Generates a metallic light sheen across headings.
```css
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.text-shimmer {
  background: linear-gradient(90deg, #f3f4f6 25%, #ffffff 50%, #f3f4f6 75%);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### 4. Fade Up Entrance (`.animate-fade-up`)
Animates page elements as they load.
```css
@keyframes fade-up {
  from { 
    opacity: 0; 
    transform: translateY(20px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

.animate-fade-up {
  animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}
```

---

## 📑 7. Copy-Paste Stylesheet (`cenvora-design.css`)

Copy this CSS file directly into any sub-product (e.g. static HTML sites, micro-frontends, separate sub-panels) to instantly inherit the Cenvora aesthetic.

```css
/* ==========================================
   CENVORA BRAND STYLESHEET
   ========================================== */

/* Fonts Import */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap');

:root {
  --font-base: 'Inter', sans-serif;
  --font-title: 'Outfit', sans-serif;
  
  --bg-primary: #000000;
  --bg-surface: rgba(20, 20, 20, 0.6);
  --bg-surface-hover: rgba(30, 30, 30, 0.8);
  --bg-input: #151515;
  
  --color-white: #ffffff;
  --color-neutral: #f5f5f7;
  --color-muted: #a1a1aa;
  
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-active: rgba(255, 255, 255, 0.2);
  
  --gradient-primary: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%);
  --gradient-primary-hover: linear-gradient(135deg, #22d3ee 0%, #a78bfa 100%);
}

/* Base resets for Cenvora Theme */
html, body {
  background-color: var(--bg-primary);
  color: var(--color-neutral);
  font-family: var(--font-base);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-title);
  color: var(--color-white);
  font-weight: 600;
}

/* Elements styling */
.bento-card {
  background: var(--bg-surface);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2); 
  transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  overflow: hidden;
  position: relative;
}

.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-active);
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  background: var(--bg-surface-hover);
}

.btn-primary {
  background: var(--gradient-primary);
  color: var(--color-white);
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font-base);
}

.btn-primary:hover {
  background: var(--gradient-primary-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #e5e5e5;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font-base);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--border-active);
}

.input-field {
  width: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 10px 16px;
  color: var(--color-white);
  outline: none;
  font-size: 14px;
  font-weight: 500;
  font-family: var(--font-base);
  transition: all 0.2s ease;
}

.input-field:focus {
  border-color: #06b6d4;
  box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.25);
}

.bg-grid {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
}

/* Scrollbars styling */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
}
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.28);
  border-radius: 999px;
}
```
