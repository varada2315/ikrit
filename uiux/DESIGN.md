---
name: Precision Engineering System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e2bfb0'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a98a7d'
  outline-variant: '#5a4136'
  surface-tint: '#ffb693'
  primary: '#ffb693'
  on-primary: '#561f00'
  primary-container: '#ff6b00'
  on-primary-container: '#572000'
  inverse-primary: '#a04100'
  secondary: '#bac8da'
  on-secondary: '#243240'
  secondary-container: '#3d4a5a'
  on-secondary-container: '#acbacc'
  tertiary: '#c3c7c9'
  on-tertiary: '#2d3133'
  tertiary-container: '#95999b'
  on-tertiary-container: '#2d3133'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#7a3000'
  secondary-fixed: '#d6e4f7'
  secondary-fixed-dim: '#bac8da'
  on-secondary-fixed: '#0f1d2a'
  on-secondary-fixed-variant: '#3b4857'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c3c7c9'
  on-tertiary-fixed: '#181c1e'
  on-tertiary-fixed-variant: '#434749'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  mono-data:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 64px
---

## Brand & Style

The design system is built to reflect the durability and precision of high-end furniture hardware. It communicates a narrative of industrial excellence through a **Premium Minimalist** lens, blending the raw strength of engineering with the polished aesthetics of luxury interior design.

The visual language utilizes a mix of **Corporate Modern** and **Glassmorphism**. Layouts are structured and disciplined, echoing the blueprints of hardware design, while interactive elements use soft frosted effects and subtle depth to feel tactile and sophisticated. The goal is to evoke a sense of "quiet luxury"—where the quality of the product is matched by the clarity of the interface.

**Key Principles:**
- **Precision:** Perfect alignment and consistent geometric ratios.
- **Durability:** High-contrast borders and solid color blocks for structural integrity.
- **Airiness:** Generous whitespace to allow high-quality product photography to breathe.

## Colors

The palette is anchored by a vibrant, high-performance orange that signals energy and precision. This is balanced by a spectrum of greys that transition from deep "Engineered Charcoal" to "Brushed Steel" silvers.

- **Primary (Engineering Orange):** Used for critical calls to action, active states, and brand accents. It should be used sparingly to maintain its impact.
- **Secondary (Brushed Steel):** A metallic-inspired silver used for secondary icons, borders, and subtle UI accents that represent the hardware materials.
- **Backgrounds:** The system defaults to a dark mode ("Deep Charcoal") to create a premium, high-contrast backdrop that makes hardware photography pop.
- **Functional Colors:** Error, success, and warning states should follow standard conventions but utilize desaturated tones to fit the professional aesthetic.

## Typography

Typography focuses on legibility and technical clarity. **Plus Jakarta Sans** provides a modern, approachable geometric feel for headings, while **Inter** ensures maximum readability for technical specifications and body copy. **Geist** is introduced for labels and technical data, providing a developer-focused, precision-engineered aesthetic for product SKU numbers and dimensions.

Scale headings aggressively on desktop to create a sense of grandeur. For mobile, reduce display sizes but maintain bold weights to preserve the brand's authoritative voice.

## Layout & Spacing

This design system employs a **Fluid 12-Column Grid** for desktop and a **4-Column Grid** for mobile. The spacing philosophy is based on an 8px base unit, favoring larger gaps (stack-lg) between major sections to emphasize the "Premium" positioning.

- **Margins:** Use wide 64px horizontal margins on desktop to center the content and create a "lookbook" feel.
- **Gutters:** Maintain a consistent 24px gutter to ensure technical drawings and product grids do not feel cluttered.
- **Rhythm:** Vertical rhythm should be strictly enforced; use `stack-md` for related elements and `stack-lg` for distinct content blocks.

## Elevation & Depth

Depth is used to simulate the physical layering of hardware components. 

- **Level 1 (Base):** Deep Charcoal (#121212) - The solid foundation.
- **Level 2 (Cards/Containers):** A subtle "Glass" effect. Use a semi-transparent background (White at 5% opacity) with a `20px` backdrop blur and a `1px` inner stroke of 10% white to define edges.
- **Shadows:** Use large, ultra-soft ambient shadows for floating elements like modals. Shadow color should be a darker tint of the background (#000000 at 40% opacity) with a 30px blur and 0px spread.
- **Interactions:** On hover, glass cards should increase in opacity and the inner stroke should brighten to the "Brushed Steel" color.

## Shapes

The shape language balances the hardness of metal with the ergonomic softness of furniture. Elements utilize `rounded-xl` (1.5rem) for primary containers and cards to create a modern, friendly silhouette.

- **Buttons & Inputs:** Use `rounded-lg` (1rem) for a slightly more structured but still approachable feel.
- **Icons:** Should be housed in circular containers or use a consistent 4px corner radius to match the typography's geometry.

## Components

### Buttons
- **Primary:** Solid "Engineering Orange" with white text. No shadow, but a subtle 1px inner glow on top.
- **Secondary:** "Brushed Steel" border (1px) with transparent background. Text in white.
- **Tertiary:** Text-only with a slight hover underline transition.

### Cards
Cards are the primary vehicle for product display. They must use the **Glassmorphism** effect described in the Elevation section. Images within cards should have a 12px border radius and a slight desaturation that returns to full color on hover.

### Input Fields
Inputs should have a dark, desaturated background (#1A1A1A) with a 1px border. When focused, the border transitions to Orange and the background gains a subtle inner shadow to simulate "pressing" into the surface.

### Technical Specification Lists
Use the **Geist** font for these lists. Alternate row backgrounds with a 2% white tint for readability. Use Orange for icons or bullet points to lead the eye.

### Chips/Tags
Small, `pill-shaped` badges used for "In Stock" or material types (e.g., "Zinc Alloy"). Use low-opacity fills of the primary color with high-contrast text.