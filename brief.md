# Ken & Johns Quality Auto Service -- Website Brief

**Tier:** Starter ($1,500) -- demo build
**Niche:** mechanic / auto repair
**Location:** 5417 Bond St, Boise, ID 83706, USA
**Phone:** (208) 375-0431
**Email:** unknown -- placeholder contact form only
**Primary Conversion Action:** call (sticky mobile click-to-call mandatory)
**Lead source:** no_website_leads (4.8 stars, 85 Google reviews)
**Owner:** Unknown (research pending -- placeholder "Ken & John" founders framing)
**Founded:** Unknown (long-standing Boise shop, research suggests decades of operation)

## Style Direction

**Iron Edge** (brass-navy palette) -- Dark steel ground, zero-radius cards, Oswald display type, brass/gold accent. Signals craft, permanence, and workshop authority. The visual feel of a well-run garage: steel lifts, tool boards, concrete floors, brass accents under fluorescent light.

### Cohort-variety reasoning

The mechanic cohort spans: J & J Automotive (kona-ember workshop, light bone ground), KAR Care (hilo-rain workshop, cool mist + kelp), Sheldon's Service (industrial iron-brass), Alexander's Automotive (industrial iron-brass), Kaimuki Auto Repair (solar-ember). This build uses the classic iron-brass pairing, differentiated from J & J's light-bone approach and KAR Care's cool-mist palette. Bond St address and Boise context differentiate from all Hawaii-based demos.

## Palette (HSL via Tailwind config)

- `iron`:        220 18% 12%  (dark navy-charcoal -- text, footer, dark sections)
- `steel`:       220 14% 18%  (alt dark surface)
- `smoke`:       40 10% 95%   (light bg / text-on-dark)
- `accent`:      40 78% 50%   (brass gold -- CTAs, stats, labels)
- `accent-light`: 40 78% 93%  (brass tint -- callout bg)
- `muted`:       220 8% 55%   (secondary text)
- `border`:      220 8% 82%   (dividers, card borders)
- `card`:        220 8% 16%   (dark card surface)

## Type Pairing

- Display: **Oswald** 500/600/700 (uppercase for hero + section heads, tight tracking)
- Body: **Inter** 400/500
- Labels: **Inter** 600 + uppercase 0.14em tracking, brass color

## Tone of Voice

Counter talk. Direct, no-fluff, capable. Write like the mechanic talks at the counter. Short sentences. Specifics beat adjectives. "Written estimate before we touch anything." No dealer-brochure language.

## Pages (Starter tier -- 5 + legal)

1. **Home** -- hero (full-bleed shop photo, dark gradient), stats strip, services overview (6 cards), testimonials, process strip, CTA band
2. **About** -- shop story, how the business runs, team approach
3. **Services** -- full service list with detail
4. **Gallery** -- work showcase with captions
5. **Contact** -- form + phone + map + hours
6. **Legal** -- privacy & terms

## References used

### 1. TWH: J & J Automotive (kona-ember workshop)
- Hero composition: full-bleed hero photo with dark gradient overlay, Archivo uppercase headline, ember accent CTA, founding year anchor
- Section order: Hero > review-wall strip > services grid > why-choose > testimonials > safety-check callout > final CTA
- Copy voice: counter-talk, direct, short sentences, plain language. "We scan it, tell you what the car is saying, and talk through options before any work starts."
- Photo treatment: dark overlay on hero, action shots of mechanic hands on engines, no luxury cars, no posed portraits
- Trust signals: 5.0 rating across 4 platforms, est. 2014, BBB A+ zero complaints, ASE mention
- Conversion path: sticky mobile call bar (ember ground), phone in nav, contact CTA in nav, section-specific CTAs vary wording
- **Apply to this build:** (1) full-bleed hero photo + dark gradient overlay pattern, (2) site.json content data architecture, (3) direct-DOM Seo component (not react-helmet), (4) sticky mobile call bar, (5) section-specific CTA wording variety

### 2. Dwell (editorial/magazine -- non-competitor reference)
- Hero composition: visual-first, high-resolution photography dominates with aspirational framing. Photography is THE lead, not decoration.
- Section order: editorial flow -- visual discovery first, then details. Navigation prioritizes exploration before transaction.
- Copy voice: journalistic authority balanced with accessible curiosity. Narrative framing in headlines ("After a Breakthrough Renovation") vs. purely descriptive.
- Photo treatment: documentary-editorial style, emphasizing materiality (metal, glass, wood), natural light conditions, real environments
- Trust signals: bylined contributor credits, institutional magazine presence, specific pricing on listings
- Conversion path: subscription CTA + event registration, not hard-sell
- **Apply to this build:** (1) let photography lead sections rather than icons, (2) narrative-style section headers that tell a story vs. generic labels, (3) documentary photo treatment -- real environments, real textures, no glamour shots, (4) editorial rhythm in copy cadence

### Cross-reference design thesis
Lead with a full-bleed workshop photo hero (per J & J) on a dark Iron Edge palette. Let the photography carry authenticity (per Dwell's documentary approach). Copy stays counter-talk direct, but section headers borrow editorial narrative framing ("What 5417 Bond St Looks Like at 7 AM" vs. generic "About Us"). Every section has a unique CTA that matches the section's content. Stats are oddly-specific. Testimonials are dated with real review platform attribution.

## Verified photo IDs (fresh set, zero cohort overlap)

All HEAD-checked 200, NAPI alt-descriptions matched to slot purpose:

| Slot | Photo ID | NAPI alt_description | Slot purpose |
|------|----------|---------------------|--------------|
| Hero | 1619642751034-765dfdf7c58e | Hands with grease working on a car engine with a metal wrench | hero: mechanic at work, hands-on |
| About | 1771340012378-3c86cb649193 | Mechanic inspecting a car engine with hood open | about: shop diagnostic work |
| Services | 1747511578112-3d21e8b3d5d7 | Mechanic works on a car's engine components | services hero: engine work |
| Gallery 1 | 1760317890322-364a810cd4da | Close-up of a car's performance brake system | brake service work |
| Gallery 2 | 1760317890314-e964ffd7e6a6 | Close-up of a car's brake rotor and caliper | brake detail |
| Gallery 3 | 1783427402535-8cb7ba33f9a7 | Exposed car front suspension and brake assembly | suspension work |
| Gallery 4 | 1769218401807-5495675a2eb1 | Close-up of a car's suspension and wheel assembly | wheel/suspension |
| Gallery 5 | 1783427401907-9a4feb7544d3 | Car front suspension, brake disc, and caliper exposed | undercarriage detail |
| Gallery 6 | 1696494561430-de087dd0bd69 | Close-up of brake on a vehicle | brake close-up |
| Contact | 1568644305664-5c7c2f88fa65 | Man fixing vehicle while holding spray can | contact: tech at work |
