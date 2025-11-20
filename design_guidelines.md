# CACES R489 Educational Website Design Guidelines

## Design Approach
**System-Based with Reference Inspiration**: Material Design principles combined with driving test app aesthetics (DMV practice test apps, Code de la Route apps). Prioritize clarity, readability, and ease of navigation for focused learning.

**Core Philosophy**: Functional, accessible, and confidence-building. Every element serves the learning objective - no decorative distractions.

## Typography
- **Primary Font**: Inter or Roboto (Google Fonts CDN) - excellent readability
- **Headings**: 
  - H1: text-3xl md:text-4xl, font-bold
  - H2: text-2xl md:text-3xl, font-semibold
  - H3: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base md:text-lg, leading-relaxed (generous line height for readability)
- **UI Labels**: text-sm md:text-base, font-medium
- **Minimum touch targets**: 44px height for all interactive elements

## Layout System
**Spacing Primitives**: Tailwind units 4, 6, 8, 12, 16 (p-4, gap-6, mb-8, py-12, mt-16)
- Mobile: py-8, px-4 for sections
- Desktop: py-12, px-6 for sections
- Maximum content width: max-w-4xl (optimal for reading and quiz content)
- Cards/containers: p-6 md:p-8

## Navigation Architecture
**Mobile-First Bottom Navigation Bar** (fixed):
- 4 main sections: Lessons, Quiz, Exam, Progress
- Icons + labels (Heroicons)
- Active state clearly indicated

**Top Header** (sticky):
- Logo/title left
- Language selector right (FR/IT/AR flags)
- Breadcrumb navigation for lesson hierarchy

## Component Library

### Lesson Viewer
- **Card-based layout**: White background, rounded-lg, shadow-md
- **Chapter header**: Sticky, with chapter number and title
- **Definition blocks**: Each definition in separate card with:
  - Title (font-semibold, text-lg)
  - French text (default visible)
  - Translate button (per definition, icon + "Traduire")
  - Related image below text (rounded corners, max-w-full)
  - Optional YouTube embed link (button style)
- **Chapter list**: Grid on desktop (grid-cols-1 md:grid-cols-2), card preview with number, title, progress indicator

### Quiz Interface (Driving Test Style)
- **Question card**: Centered, max-w-3xl
  - Large question number indicator (top-left badge)
  - Question text (text-lg, font-semibold)
  - Image (if present) - full width within card, aspect-video or aspect-square
  - Answer options: Large buttons (min-h-14), full width, clear spacing (gap-3)
  - Immediate feedback: Green border + checkmark for correct, red border + X for incorrect
  - Explanation panel slides in below after answer
- **Progress bar**: Top of screen showing question X of Y
- **Timer** (optional): Top-right corner, countdown display

### Exam Simulation
- **Start screen**: 
  - Select question count (30/50/100) - large radio buttons
  - Start button - prominent, full-width on mobile
- **Question interface**: Same as quiz but with module distribution indicator
- **Results screen**: 
  - Large score display (percentage + pass/fail)
  - Breakdown by topic/chapter
  - Review incorrect answers button
  - Retake button

### Progress Dashboard
- **Score cards**: Grid layout (grid-cols-1 md:grid-cols-3)
  - Overall score
  - Per-module scores
  - Recent attempts
- **Charts**: Simple progress bars showing percentage per chapter
- **Recovery Path**: Highlighted card showing weakest topics with "Study Now" CTA
- **History timeline**: List of attempts with date, score, time taken

## Buttons & Interactions
- **Primary CTA**: Rounded-lg, px-6 py-3, font-semibold, shadow-sm
- **Secondary**: Outlined variant
- **Icon buttons**: Rounded-full, p-3
- **Answer buttons**: Justify-start, text-left, border-2, hover:shadow-md
- **Translation toggle**: Small, icon + text, positioned top-right of definition card

## Images
**No hero image** - This is a utility application focused on learning, not marketing.

**Image Usage**:
- Lesson images: From PDF or stock photos of forklifts, warehouse safety, equipment
  - Placement: Below definition text within card, rounded-lg
  - Size: max-w-full, height auto, aspect-video preferred
- Quiz/exam images: Centered above answers, larger display (aspect-4/3)
- Progress icons: Simple illustrations or icons for empty states

**Stock image sources**: Unsplash, Pexels (forklift operations, warehouse safety, CACES training scenarios)

## Accessibility & UX
- High contrast text (WCAG AA minimum)
- Focus visible states on all interactive elements (ring-2 ring-offset-2)
- Skip to content link
- Keyboard navigation throughout
- Touch-friendly spacing (minimum 12px between interactive elements)
- Loading states for translation API calls
- Offline indicator when cached content is displayed

## Visual Hierarchy
1. Question/current content (largest, centered)
2. Navigation aids (breadcrumbs, progress)
3. Secondary actions (translate, info)
4. Supportive content (explanations, references)

## Responsive Breakpoints
- Mobile: base (single column, bottom nav)
- Tablet: md: (max-w-2xl content, two-column grids where appropriate)
- Desktop: lg: (max-w-4xl content, enhanced spacing)

**Icons**: Heroicons (CDN) - outline style for navigation, solid for status indicators