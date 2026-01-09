# Portfolio Site

A high-end, non-templated personal portfolio website positioned across Data Analytics, Full-Stack Engineering, and Quantitative Research.

## Design Philosophy

This site is designed as a **personal research studio / digital lab**, not a typical developer portfolio. It emphasizes:

- Extremely clean and minimal design
- Editorial layout with strong typography hierarchy
- Grid-based structure
- Subtle high-end animations
- Calm, confident, intelligent vibe
- "human × data × systems" theme

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Spline** (3D system objects)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### 1. Replace Hero Portrait

Add your portrait image to `/public/portrait.jpg` and uncomment the Image component in `components/sections/Hero.tsx`.

**Portrait Requirements:**
- Studio / natural light
- Neutral clothes
- Serious framing
- Not a selfie
- Professional editing

### 2. Add Spline Scene

1. Create or import a Spline scene (abstract machine, data structure, financial curve sculpture)
2. Export it from Spline and get the scene URL
3. Uncomment the Spline component in `components/sections/Research.tsx`
4. Replace `YOUR_SCENE_URL` with your actual Spline scene URL

### 3. Update Contact Information

Edit `components/sections/Contact.tsx` to add your:
- Email address
- LinkedIn profile
- GitHub profile
- Twitter/X profile

### 4. Customize Case Studies

Edit the `caseStudies` array in `components/sections/SelectedWork.tsx` with your actual projects. Each case study should include:
- Challenge
- Approach
- Outcome
- Technologies used

### 5. Update Research Topics

Edit the `researchTopics` array in `components/sections/Research.tsx` with your current research interests.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── Container.tsx   # Container component
│   │   └── Grid.tsx        # Grid component
│   └── sections/
│       ├── Hero.tsx        # Hero section
│       ├── CapabilityZones.tsx
│       ├── SelectedWork.tsx
│       ├── Research.tsx
│       ├── Principles.tsx
│       └── Contact.tsx
└── public/
    └── portrait.jpg        # Place your portrait here
```

## Build for Production

```bash
npm run build
npm start
```

## Design Notes

- **No glassmorphism, neon, cyberpunk, or terminal themes**
- Light neutral background (#fafafa)
- Black/charcoal typography
- Restrained accent color (blue #2563eb)
- Large whitespace
- Data-inspired visual elements
- Spline used as sculptural system object, not decoration

The site should make recruiters, quants, or CTOs think: "This person is not playing the same game."

