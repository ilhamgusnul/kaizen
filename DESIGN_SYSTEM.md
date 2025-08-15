# Design System - Kaizen Digital

## Overview

Design system untuk Kaizen Digital yang konsisten, scalable, dan mudah digunakan. Sistem ini menggunakan Tailwind CSS sebagai foundation dengan custom design tokens.

## Color Palette

### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Royal Blue | `#0055DD` | Heading, aksen, background cover, Element |
| Accent Blue | `#1997FF` | Highlight teks, icon, bullet point |
| White | `#FFFFFF` | Background, Text |
| Dark Grey | `#222222` | Heading, Paragraf |
| Light Gray | `#757575` | Caption (Small Text) |

### Semantic Color Scale

#### Primary (Royal Blue)
- `primary-50`: `#E6F0FF` - Lightest background
- `primary-100`: `#CCE1FF` - Light background
- `primary-200`: `#99C3FF` - Lighter accent
- `primary-300`: `#66A5FF` - Light accent
- `primary-400`: `#3387FF` - Medium accent
- `primary-500`: `#0055DD` - Base color
- `primary-600`: `#0044B1` - Dark accent
- `primary-700`: `#003385` - Darker accent
- `primary-800`: `#002259` - Very dark accent
- `primary-900`: `#00112C` - Darkest accent

#### Secondary (Accent Blue)
- `secondary-50`: `#E6F4FF` - Lightest background
- `secondary-100`: `#CCE9FF` - Light background
- `secondary-200`: `#99D3FF` - Lighter accent
- `secondary-300`: `#66BDFF` - Light accent
- `secondary-400`: `#33A7FF` - Medium accent
- `secondary-500`: `#1997FF` - Base color
- `secondary-600`: `#1479CC` - Dark accent
- `secondary-700`: `#0F5B99` - Darker accent
- `secondary-800`: `#0A3D66` - Very dark accent
- `secondary-900`: `#051F33` - Darkest accent

#### Neutral (Grays)
- `neutral-50`: `#F5F5F5` - Lightest background
- `neutral-100`: `#E5E5E5` - Light background
- `neutral-200`: `#CCCCCC` - Border color
- `neutral-300`: `#B3B3B3` - Disabled text
- `neutral-400`: `#999999` - Placeholder text
- `neutral-500`: `#757575` - Caption text
- `neutral-600`: `#5C5C5C` - Secondary text
- `neutral-700`: `#444444` - Body text
- `neutral-800`: `#333333` - Heading text
- `neutral-900`: `#222222` - Primary heading

## Typography

### Font Families

- **Noto Sans JP**: Primary font untuk UI, headings, dan body text
- **Noto Serif**: Secondary font untuk special content dan quotes

### Font Scale

#### Display Text
- `display-2xl`: 4.5rem (72px) - Hero headlines
- `display-xl`: 3.75rem (60px) - Large headlines
- `display-lg`: 3rem (48px) - Main headlines
- `display-md`: 2.25rem (36px) - Section headlines
- `display-sm`: 1.875rem (30px) - Subsection headlines

#### Heading Text
- `heading-2xl`: 1.875rem (30px) - Page titles
- `heading-xl`: 1.5rem (24px) - Section titles
- `heading-lg`: 1.25rem (20px) - Subsection titles
- `heading-md`: 1.125rem (18px) - Card titles
- `heading-sm`: 1rem (16px) - Small titles

#### Body Text
- `body-xl`: 1.25rem (20px) - Large body text
- `body-lg`: 1.125rem (18px) - Large body text
- `body-md`: 1rem (16px) - Default body text
- `body-sm`: 0.875rem (14px) - Small body text
- `body-xs`: 0.75rem (12px) - Extra small text

#### Caption Text
- `caption-lg`: 0.875rem (14px) - Large captions
- `caption-md`: 0.75rem (12px) - Default captions
- `caption-sm`: 0.625rem (10px) - Small captions

### Font Weights

- `thin`: 100
- `extralight`: 200
- `light`: 300
- `normal`: 400
- `medium`: 500
- `semibold`: 600
- `bold`: 700
- `extrabold`: 800
- `black`: 900

## Component System

### Buttons

#### Primary Button
```html
<button class="btn-primary">Primary Action</button>
```

#### Secondary Button
```html
<button class="btn-secondary">Secondary Action</button>
```

#### Ghost Button
```html
<button class="btn-ghost">Ghost Action</button>
```

#### Button Sizes
- Default: `px-6 py-3`
- Small: `btn-small` (px-4 py-2)
- Large: `btn-large` (px-8 py-4)

### Cards

#### Basic Card
```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</div>
```

#### Hover Card
```html
<div class="card-hover">
  <h3>Interactive Card</h3>
  <p>This card has hover effects</p>
</div>
```

#### Elevated Card
```html
<div class="card-elevated">
  <h3>Elevated Card</h3>
  <p>This card has more prominent shadow</p>
</div>
```

### Form Elements

#### Input Field
```html
<input type="text" class="input" placeholder="Enter text here" />
```

#### Input States
```html
<input type="text" class="input input-error" placeholder="Error state" />
<input type="text" class="input input-success" placeholder="Success state" />
```

### Navigation

#### Nav Link
```html
<a href="#" class="nav-link">Navigation Link</a>
```

#### Active Nav Link
```html
<a href="#" class="nav-link nav-link-active">Active Link</a>
```

### Badges

#### Primary Badge
```html
<span class="badge badge-primary">Primary</span>
```

#### Secondary Badge
```html
<span class="badge badge-secondary">Secondary</span>
```

#### Neutral Badge
```html
<span class="badge badge-neutral">Neutral</span>
```

### Icons

#### Icon Sizes
```html
<svg class="icon-sm">...</svg>  <!-- 16px -->
<svg class="icon-md">...</svg>  <!-- 24px -->
<svg class="icon-lg">...</svg>  <!-- 32px -->
<svg class="icon-xl">...</svg>  <!-- 48px -->
```

## Layout System

### Containers

#### Custom Container
```html
<div class="container-custom">
  <!-- Content with max-width 7xl -->
</div>
```

#### Narrow Container
```html
<div class="container-narrow">
  <!-- Content with max-width 4xl -->
</div>
```

#### Wide Container
```html
<div class="container-wide">
  <!-- Content with max-width 7xl -->
</div>
```

### Spacing

#### Section Spacing
```html
<section class="section-padding">
  <!-- Section with consistent padding -->
</section>
```

#### Component Spacing
```html
<div class="space-component">
  <!-- Component with medium spacing -->
</div>
```

#### Element Spacing
```html
<div class="space-element">
  <!-- Element with small spacing -->
</div>
```

### Grid System

#### Auto-fit Grid
```html
<div class="grid-auto-fit">
  <!-- Responsive grid that fits items -->
</div>
```

#### Auto-fill Grid
```html
<div class="grid-auto-fill">
  <!-- Responsive grid that fills space -->
</div>
```

## Shadow System

### Shadow Variants
- `shadow-soft`: Subtle shadow for cards and buttons
- `shadow-medium`: Medium shadow for elevated elements
- `shadow-large`: Large shadow for prominent elements

## Border Radius

### Radius Scale
- `rounded-lg`: 0.5rem (8px) - Default
- `rounded-xl`: 1rem (16px) - Large
- `rounded-2xl`: 1.5rem (24px) - Extra large
- `rounded-3xl`: 2rem (32px) - Maximum

## Animation

### Fade In Up
```html
<div class="animate-fade-in-up">
  <!-- Element animates from bottom to top -->
</div>
```

### Animation Delays
```html
<div class="animate-fade-in-up animation-delay-200">
  <!-- Element animates with 200ms delay -->
</div>
```

## Background Patterns

### Dots Pattern
```html
<div class="bg-pattern-dots">
  <!-- Background with dot pattern -->
</div>
```

### Grid Pattern
```html
<div class="bg-pattern-grid">
  <!-- Background with grid pattern -->
</div>
```

## Usage Guidelines

### Color Usage
1. **Royal Blue**: Use for primary actions, headings, and important elements
2. **Accent Blue**: Use for secondary actions, highlights, and interactive elements
3. **Dark Grey**: Use for primary text and headings
4. **Light Gray**: Use for secondary text, captions, and less important information
5. **White**: Use for backgrounds and primary text on dark backgrounds

### Typography Usage
1. **Display text**: Use for hero sections and main headlines
2. **Heading text**: Use for section titles and navigation
3. **Body text**: Use for main content and descriptions
4. **Caption text**: Use for metadata, timestamps, and small details

### Component Usage
1. **Buttons**: Use primary for main actions, secondary for alternative actions
2. **Cards**: Use for content containers and information grouping
3. **Forms**: Use consistent styling for all form elements
4. **Navigation**: Use consistent link styling throughout the application

### Accessibility
1. Ensure sufficient color contrast (minimum 4.5:1 for normal text)
2. Use semantic HTML elements
3. Provide focus indicators for interactive elements
4. Test with screen readers and keyboard navigation

## Implementation

### Tailwind Classes
All design tokens are available as Tailwind CSS classes:

```html
<!-- Colors -->
<div class="bg-royal-blue text-white">Primary background</div>
<div class="text-accent-blue">Accent text</div>

<!-- Typography -->
<h1 class="text-display-lg font-bold">Display heading</h1>
<p class="text-body-md">Body text</p>

<!-- Spacing -->
<div class="py-16 lg:py-24">Section spacing</div>
```

### Custom CSS Classes
Use the predefined component classes for consistent styling:

```html
<button class="btn-primary">Primary Button</button>
<div class="card-hover">Interactive Card</div>
<input class="input" type="text" />
```

## Maintenance

### Adding New Components
1. Define the component in `src/styles/globals.css`
2. Use existing design tokens when possible
3. Document the component in this file
4. Test across different screen sizes

### Updating Design Tokens
1. Update values in `tailwind.config.js`
2. Update corresponding CSS in `src/styles/globals.css`
3. Test all components that use the updated tokens
4. Update documentation

### Version Control
- Keep design system changes in separate commits
- Document breaking changes clearly
- Test thoroughly before merging to main branch
