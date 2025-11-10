# Mobile Repair Shop - Design Guidelines

## Design Approach

**Selected System:** Modern Clean Professional (inspired by Apple's service pages + Stripe's clarity)

**Rationale:** Mobile repair is a service business requiring trust and professionalism. The design prioritizes clarity, credibility, and easy access to service information while maintaining a modern, tech-savvy aesthetic.

## Core Design Elements

### Typography
- **Headings:** Inter or SF Pro Display
  - Hero: text-5xl to text-6xl, font-bold
  - Section titles: text-3xl to text-4xl, font-bold
  - Subsections: text-xl to text-2xl, font-semibold
- **Body:** Inter or SF Pro Text
  - Primary: text-base, font-normal
  - Small: text-sm for captions and metadata
  - Leading: Generous line-height (leading-relaxed for readability)

### Layout System
**Spacing Units:** Tailwind 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 (mobile), py-24 (desktop)
- Component spacing: gap-8 between cards, gap-6 within
- Container: max-w-7xl with px-6 (mobile), px-8 (desktop)

### Component Library

**Navigation:**
- Fixed header with logo left, nav links right
- Mobile: Hamburger menu with smooth slide-in
- CTA button in navigation ("Get a Quote" or "Contact Us")

**Hero Section:**
- Full-width background image showing skilled technician at work or clean repair workspace
- Height: min-h-[600px] on desktop, min-h-[500px] mobile
- Overlay with semi-transparent gradient for text readability
- Centered content: Shop name, compelling tagline ("Expert Mobile Repairs - Same Day Service"), primary CTA with blurred background
- Trust indicator: "5000+ Devices Repaired" or similar

**Services Section:**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Service cards with icon (from Heroicons), title, brief description
- Cards: Subtle border, rounded-xl, hover lift effect (subtle shadow)
- Services: Screen Repair, Battery Replacement, Water Damage, Software Issues, Camera Repair, Charging Port, Back Glass, Data Recovery

**Pricing Guide:**
- Two-column layout on desktop: grid-cols-1 lg:grid-cols-2
- Pricing cards organized by device type (iPhone, Samsung, Google, etc.)
- Each card: Device image thumbnail, repair type, price range
- Clear disclaimer: "Final price determined after diagnosis"

**Why Choose Us:**
- Three-column grid: grid-cols-1 md:grid-cols-3
- Benefits: "Expert Technicians" (5+ years experience), "Quality Parts" (OEM or premium aftermarket), "Warranty" (90-day guarantee)
- Each benefit: Icon, bold heading, supporting text

**Process Section:**
- Horizontal timeline on desktop, vertical on mobile
- 4 steps: "Bring Device" → "Free Diagnosis" → "Quick Repair" → "Quality Check"
- Step numbers in large, semi-bold font with connecting line

**Contact Section:**
- Two-column: Contact form (left), Business info + Map placeholder (right)
- Form fields: Name, Phone, Device Type, Issue Description, Submit button
- Business info: Address, Phone (clickable tel: link), Email, Hours
- Google Maps embed placeholder: aspect-video, rounded-lg

**Footer:**
- Three-column layout: About/Services/Contact columns
- Social media icons (Facebook, Instagram, Twitter)
- Copyright and basic links (Privacy, Terms)
- Newsletter signup: "Get repair tips and exclusive offers"

### Images

**Hero Image:**
- Large background image: Professional technician repairing phone with precision tools, or clean modern repair workspace with organized tools
- Treatment: Subtle dark overlay (40% opacity) for text contrast

**Service Section:**
- Use Heroicons for service type indicators (wrench, battery, droplet, code, camera, etc.)

**Process Section:**
- Small illustrative icons for each step (device, magnifying glass, tools, checkmark)

**Pricing Cards:**
- Small device thumbnails (128x128) for each phone model category

### Animations
- Minimal, purposeful only
- Hero CTA: Subtle scale on hover
- Service cards: Gentle lift with shadow transition
- Scroll-triggered fade-in for sections (once, subtle)

### Forms
- Input fields: Consistent height (h-12), rounded-lg borders
- Focus states: Border highlight with subtle shadow
- Labels: text-sm, font-medium, positioned above inputs
- Button: Full rounded-lg, px-8, py-3, font-semibold

### Mobile Responsiveness
- Stack all multi-column layouts to single column below md breakpoint
- Hero text: Scale down to text-3xl on mobile
- Touch-friendly: Minimum 44px tap targets for buttons and links
- Padding reduction: py-12 instead of py-24 on mobile sections

This design creates a professional, trustworthy presence that helps customers quickly understand services, see transparent pricing, and easily contact the shop for repairs.