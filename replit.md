# PhoneFixPro - Mobile Repair Shop Website

## Overview

PhoneFixPro is a modern, professional website for a mobile phone repair service business. The application is a frontend-focused marketing and lead generation platform designed to build trust with customers, showcase repair services, display transparent pricing, and facilitate quote requests. The design emphasizes clarity, credibility, and ease of access to service information, following a clean professional aesthetic inspired by Apple's service pages and Stripe's clarity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and form handling
- **Styling**: Tailwind CSS with custom design system

**UI Component System:**
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Design System**: shadcn/ui components with "new-york" style variant
- **Typography**: Inter font family (from Google Fonts) for headings and body text
- **Color Scheme**: Neutral base color with HSL-based CSS custom properties for theming
- **Spacing**: Tailwind's spacing scale (4, 6, 8, 12, 16, 20, 24)
- **Design Philosophy**: Modern clean professional with generous whitespace and hover effects

**Page Structure:**
- Single-page application with smooth scrolling sections
- Sections: Hero, Services, Pricing, Why Choose Us, Process, Contact, Footer
- Fixed navigation header with mobile hamburger menu
- Responsive design with mobile-first approach

**Form Handling:**
- React Hook Form with Zod schema validation
- Contact form for quote requests (name, phone, device type, issue description)
- Client-side validation with user-friendly error messages
- Toast notifications for user feedback

### Backend Architecture

**Server Setup:**
- **Framework**: Express.js with TypeScript
- **Build**: esbuild for server bundling
- **Development**: tsx for TypeScript execution in development
- **Architecture**: Minimal backend currently serving static assets

**Current Implementation:**
- Frontend-only website with no active backend routes
- Storage interface defined but not implemented (MemStorage placeholder)
- Server primarily handles Vite middleware in development and static file serving in production

**Design Decision Rationale:**
The application is intentionally built as a static marketing site with minimal backend requirements. This approach provides:
- Fast load times and excellent SEO
- Lower hosting costs
- Easy deployment and scaling
- Future extensibility when backend features are needed (contact form submission, appointment booking, etc.)

### Data Layer

**Schema Definitions:**
- TypeScript interfaces and Zod schemas defined in `shared/schema.ts`
- Shared between frontend validation and potential backend processing
- Types include: ContactFormData, Service, PricingItem, Benefit, ProcessStep

**Database Preparation:**
- Drizzle ORM configured with PostgreSQL dialect
- Neon serverless PostgreSQL connection ready
- Database schema file structure in place but not actively used
- Migration system configured via drizzle-kit

**Design Decision:**
Database infrastructure is configured but not utilized in current version, allowing rapid addition of backend features like:
- Storing quote requests
- Customer management
- Repair tracking
- Appointment scheduling

### Component Organization

**Atomic Design Approach:**
- **Pages**: Home (single page), NotFound (404 handler)
- **Feature Components**: Navigation, Hero, Services, Pricing, WhyChooseUs, Process, Contact, Footer
- **UI Components**: Complete shadcn/ui library (40+ components)
- **Hooks**: Custom hooks for mobile detection and toast notifications
- **Utils**: Tailwind class merging utility

**Data Flow:**
- Static content hardcoded in components for maximum performance
- Service and pricing data defined as typed arrays
- Form data flows through React Hook Form → Zod validation → Toast notification
- No API calls in current implementation

## External Dependencies

### Third-Party Services

**Frontend Libraries:**
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Performant form handling with minimal re-renders
- **zod**: Runtime type validation and schema definition
- **wouter**: Lightweight routing (4x smaller than React Router)
- **lucide-react**: Icon library (feather-style icons)
- **react-icons**: Social media icons (Facebook, Instagram, Twitter)

**UI Component Dependencies:**
- **@radix-ui/***: 25+ accessible, unstyled component primitives
- **class-variance-authority**: Type-safe variant styling
- **tailwind-merge**: Intelligent Tailwind class merging
- **cmdk**: Command palette component
- **vaul**: Drawer component
- **embla-carousel-react**: Carousel component
- **react-day-picker**: Calendar/date picker
- **recharts**: Charting library (included but not actively used)

**Build Tools:**
- **Vite**: Next-generation frontend build tool
- **@vitejs/plugin-react**: React Fast Refresh support
- **esbuild**: Fast JavaScript bundler for production
- **tsx**: TypeScript execution for development
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS & Autoprefixer**: CSS processing

**Database & ORM:**
- **Drizzle ORM**: TypeScript ORM with PostgreSQL support
- **drizzle-kit**: Schema management and migrations
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-zod**: Zod schema generation from Drizzle schemas

**Development Tools:**
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for Replit
- **@replit/vite-plugin-cartographer**: Code navigation (development only)
- **@replit/vite-plugin-dev-banner**: Development banner (development only)

### Asset Dependencies

**Fonts:**
- Google Fonts: Inter font family (weights 400, 500, 600, 700, 800)
- Preconnected to fonts.googleapis.com and fonts.gstatic.com for performance

**Images:**
- Unsplash for hero background image (mobile repair workspace)
- No CDN or image optimization service currently configured

### Design System References

**Inspiration Sources:**
- Apple's service pages: Clean, professional aesthetic
- Stripe's clarity: Clear information hierarchy and pricing transparency
- Modern web design standards: Generous whitespace, subtle animations, card-based layouts

**Custom CSS Variables:**
- Comprehensive HSL-based color system supporting light/dark modes
- Button and badge outline intensities
- Elevation levels (elevate-1, elevate-2)
- Shadow utilities (shadow-2xs, shadow-xs)
- Responsive font and spacing scales