import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

doc = Document()

# Set standard margins (1 inch)
for section in doc.sections:
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)

# Colors
COLOR_PRIMARY = RGBColor(21, 128, 61)    # Emerald 700 (#15803D)
COLOR_DARK = RGBColor(28, 25, 23)        # Stone 900 (#1C1917)
COLOR_MUTED = RGBColor(120, 113, 108)    # Stone 500 (#78716C)
COLOR_CODE = RGBColor(15, 23, 42)        # Slate 900 (#0F172A)

def set_cell_background(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{hex_color}"/>')
    # If tcW exists, insert shd immediately after tcW or after tcBorders
    tcW = tcPr.find('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}tcW')
    if tcW is not None:
        idx = tcPr.index(tcW) + 1
        tcPr.insert(idx, shd)
    else:
        tcPr.append(shd)

def add_title(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.space_before = Pt(0)
    run = p.add_run(text)
    run.font.name = "Georgia"
    run.font.size = Pt(24)
    run.font.bold = True
    run.font.color.rgb = COLOR_PRIMARY
    return p

def add_subtitle(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(8)
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(12)
    run.font.color.rgb = RGBColor(87, 96, 106)
    return p

def add_meta(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(16)
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(9.5)
    run.font.color.rgb = COLOR_MUTED
    return p

def add_heading_1(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(16)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Georgia"
    run.font.size = Pt(15)
    run.font.bold = True
    run.font.color.rgb = COLOR_PRIMARY
    return p

def add_heading_2(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(12)
    run.font.bold = True
    run.font.color.rgb = COLOR_DARK
    return p

def add_body(text, space_after=6):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(10.5)
    run.font.color.rgb = COLOR_DARK
    return p

def add_bullet(text):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.15
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(10)
    run.font.color.rgb = COLOR_DARK
    return p

def add_code_snippet(code_text):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.25)
    p.paragraph_format.space_before = Pt(3)
    p.paragraph_format.space_after = Pt(8)
    p.paragraph_format.line_spacing = 1.05
    run = p.add_run(code_text)
    run.font.name = "Consolas"
    run.font.size = Pt(9.0)
    run.font.color.rgb = COLOR_CODE
    return p

def format_table(table, col_widths, header_bg="15803D"):
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, row in enumerate(table.rows):
        is_header = (i == 0)
        for j, cell in enumerate(row.cells):
            cell.width = Inches(col_widths[j])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            
            if is_header:
                set_cell_background(cell, header_bg)
            else:
                set_cell_background(cell, "F8FAFC" if i % 2 == 1 else "FFFFFF")
                
            for p in cell.paragraphs:
                p.paragraph_format.space_before = Pt(2)
                p.paragraph_format.space_after = Pt(2)
                for run in p.runs:
                    run.font.name = "Calibri"
                    run.font.size = Pt(9.5 if not is_header else 10)
                    if is_header:
                        run.font.bold = True
                        run.font.color.rgb = RGBColor(255, 255, 255)
                    else:
                        run.font.color.rgb = COLOR_DARK

# ==================== DOCUMENT CONTENT GENERATION ====================

# Title & Metadata
add_title("BookHaven eCommerce Bookstore")
add_subtitle("Technical Architecture, End-to-End System Flow, Local Run & Production Deployment Guide")
add_meta("Document Version: 1.2.0 | Status: Production Ready | Platform: React 18 + Vite 6 + TypeScript 5.6 + Tailwind CSS 3.4")

# Section 1
add_heading_1("1. Site Purpose, Domain & Business Overview")
add_body("BookHaven is a modern, production-grade, mobile-first eCommerce bookstore designed to provide an intuitive, high-performance digital shopping experience for bibliophiles, developers, researchers, and students. The platform delivers physical hardcovers, paperbacks, e-books, and audiobooks with instantaneous live search, granular faceted filtering, interactive shopping bag drawer, client-side verified checkout, and reader reviews.")

add_heading_2("Key Domain Capabilities & Feature Matrix:")
add_bullet("Live Search & Discovery: 250ms debounced multi-field matching across titles, authors, categories, descriptions, and ISBN numbers with instant dropdown preview.")
add_bullet("Faceted Catalog Filtering: Multi-select genres, author filtering, price sliders ($10-$80), star rating thresholds (4+, 3+, 2+), format selection, and in-stock toggle.")
add_bullet("Interactive Shopping Bag Drawer: Slide-over drawer with instant quantity modifications, real-time item calculations, and a progressive $50 Free Shipping threshold bar.")
add_bullet("Automated Promo Voucher Engine: Real-time code validation (WELCOME10, BOOKWORM20, SAVE5, SUMMER25) calculating percentage or fixed discounts.")
add_bullet("Secure Multi-Step Checkout: Comprehensive form validation for shipping address, delivery tiers (Standard, Priority Air, Overnight), and payment formatting (Credit Card, PayPal, Apple Pay, COD).")
add_bullet("Reader Community & Profiles: Customer reviews with rating distributions, verified reader badges, helpful voting, address book manager, order tracking, and reading wishlist.")

# Section 2
add_heading_1("2. Technology Stack & Architectural Specifications")
tech_table_data = [
    ["Architecture Tier", "Technology / Library", "Technical Purpose & Implementation"],
    ["Frontend Core", "React 18.3 + TypeScript 5.6", "Functional component architecture, strict typing, custom hooks, and React 18 concurrent rendering."],
    ["Build & Bundler", "Vite 6.0 + ESBuild + Rollup", "Instant development server start, lightning-fast HMR, and tree-shaken minified production bundles."],
    ["CSS Framework", "Tailwind CSS 3.4 + PostCSS", "Utility-first responsive styling, custom warm paper palette, book 3D elevations, and line-clamp utilities."],
    ["Client Routing", "React Router DOM v6.28", "Declarative client-side routing, layout shells, URL search parameter synchronization, and 404 handlers."],
    ["State Management", "React Context API + Custom Hooks", "Decoupled domain contexts (CartContext, AuthContext, WishlistContext, ToastContext) with LocalStorage persistence."],
    ["Network & API", "Axios 1.7.9 + Service Layer", "Configured Axios instance with request/response interceptors, auth token injection, and async mock service providers."],
    ["Icons & Helpers", "Lucide React + clsx + tailwind-merge", "Accessible SVG icons and dynamic classname resolution utilities."]
]

t1 = doc.add_table(rows=len(tech_table_data), cols=3)
for r_idx, row in enumerate(tech_table_data):
    for c_idx, val in enumerate(row):
        t1.cell(r_idx, c_idx).text = val
format_table(t1, [1.5, 1.8, 3.2], "15803D")

# Section 3
add_heading_1("3. Visual Architectural Flow & System Hierarchy")
add_body("The colored architectural flow diagram below illustrates the complete 4-tier system hierarchy, cross-layer communication, and data flow from user interaction down to local persistence:")

# Insert the diagram image
diagram_img_path = os.path.abspath("BookHaven_Architecture_Diagram.png")
if os.path.exists(diagram_img_path):
    p_img = doc.add_paragraph()
    p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img.paragraph_format.space_before = Pt(6)
    p_img.paragraph_format.space_after = Pt(8)
    doc.add_picture(diagram_img_path, width=Inches(6.5))
    
    caption = doc.add_paragraph()
    caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
    caption.paragraph_format.space_after = Pt(12)
    run_cap = caption.add_run("Figure 1: Full-Stack Architecture & Multi-Tier Color Flow Diagram for BookHaven")
    run_cap.font.name = "Calibri"
    run_cap.font.size = Pt(9.5)
    run_cap.font.italic = True
    run_cap.font.color.rgb = COLOR_MUTED

add_heading_2("Layer Breakdown & Structural Responsibilities:")
arch_table_data = [
    ["Tier / Layer", "Core Modules & Components", "Data Flow & Interaction Responsibilities"],
    ["1. Presentation Layer (UI/UX)", "• MainLayout / Navbar / Footer\n• SearchBar (250ms Debounced)\n• BookCard / BookFilter / BookSort\n• CartDrawer / CartSummaryCard\n• AddressForm / PaymentForm\n• OrderSuccessModal", "Renders responsive, accessible views across Mobile, Tablet, and Desktop. Captures user interactions, dispatches actions to Contexts, and listens for state changes."],
    ["2. State & Context Layer", "• CartContext (Items, Shipping, Tax, Promo)\n• AuthContext (User, Session, Addresses)\n• WishlistContext (Saved Books)\n• ToastContext (Notification Queue)", "Provides single source of truth for global state. Automatically recalculates totals, triggers toast alerts, and serializes state mutations into LocalStorage."],
    ["3. Asynchronous Service Layer", "• bookService (Catalog, Filters, Reviews)\n• orderService (Order Creation, Promo Engine)\n• authService (Login, Register, Password Reset)\n• api.ts (Axios Interceptors & Config)", "Abstracts data fetching logic. Simulates network latency (200-500ms), manages bearer tokens, validates promotional vouchers, and processes order creation."],
    ["4. Persistence & Mock Data Layer", "• mockBooks.ts (20+ Rich Books)\n• mockCategories.ts (8 Genres)\n• mockPromos.ts (Voucher Rules)\n• Browser LocalStorage Keys", "Stores mock product catalog, customer reviews, active promo codes, and persists user shopping bag (bookhaven_cart_items) and order history (bookhaven_orders)."]
]

t2 = doc.add_table(rows=len(arch_table_data), cols=3)
for r_idx, row in enumerate(arch_table_data):
    for c_idx, val in enumerate(row):
        t2.cell(r_idx, c_idx).text = val
format_table(t2, [1.6, 2.2, 2.7], "15803D")

# Section 4
add_heading_1("4. End-to-End User Journeys & Request Flow Sequences")
add_body("The sequence matrix below outlines how data flows across components, context hooks, and services during key reader operations:")

flow_table_data = [
    ["User Journey Stage", "User Action & Trigger", "System Execution & State Mutation"],
    ["1. Live Search", "User types title, author, or ISBN into header search input.", "useDebounce (250ms) fires query to bookService.getBooks(). Dropdown displays matching books with cover thumbnail and price."],
    ["2. Catalog Filtering", "User selects category checkboxes, adjusts price slider, or rating.", "Filters update BookFilterState; URL query params update; books re-fetch and render in responsive BookGrid with active badges."],
    ["3. Add to Bag", "User clicks 'Add to Bag' from card, quick view modal, or details page.", "addToCart() updates CartContext; ToastContext displays confirmation toast; item is persisted to LocalStorage; Free Shipping bar updates."],
    ["4. Apply Promo Code", "User enters 'WELCOME10' in cart drawer or summary card.", "applyPromoCode() calls orderService.validatePromo(); CartSummary recalculates subtotal, discount amount, 8% tax, and total."],
    ["5. Checkout & Payment", "User completes address, chooses delivery tier, and enters payment.", "Form validation checks email, phone, ZIP, card number, MM/YY, and CVV; on submit, createOrder() saves order to history and opens receipt modal."],
    ["6. Order History", "User views Profile page (/profile).", "Profile loads saved orders with status badges (Processing, Shipped, Delivered), item list, and tracking numbers."]
]

t3 = doc.add_table(rows=len(flow_table_data), cols=3)
for r_idx, row in enumerate(flow_table_data):
    for c_idx, val in enumerate(row):
        t3.cell(r_idx, c_idx).text = val
format_table(t3, [1.4, 2.1, 3.0], "15803D")

# Section 5
add_heading_1("5. Local Development Setup & Execution Guide")
add_heading_2("5.1 Prerequisites:")
add_bullet("Node.js v18.0.0 or higher (LTS v20 or v24 recommended)")
add_bullet("npm v9.0.0 or higher (or pnpm / yarn)")
add_bullet("Modern browser (Chrome, Edge, Firefox, Safari)")

add_heading_2("5.2 Step-by-Step Installation & Run Commands:")
add_code_snippet("""# 1. Clone or navigate to the repository directory
cd eCommerce_BookStore_BOB

# 2. Install project dependencies
npm install

# 3. Start the Vite local development server
npm run dev

# Server will launch at: http://localhost:3000""")

add_heading_2("5.3 Demo Reader Credentials & Promo Codes for Verification:")
add_bullet("Demo User Email: eleanor.sterling@example.com")
add_bullet("Demo User Password: BookLover2024! (or click 'Auto-fill' pill on /login)")
add_bullet("WELCOME10: 10% off entire order")
add_bullet("BOOKWORM20: 20% off orders $40+")
add_bullet("SAVE5: $5.00 off orders $25+")
add_bullet("SUMMER25: 25% off orders $60+")

# Section 6
add_heading_1("6. Production Build & Deployment Guide")
add_heading_2("6.1 Production Compilation Command:")
add_code_snippet("""# Run TypeScript type-checking and Vite production build
npm run build

# Output generated in dist/ directory:
# dist/index.html               (~1.27 kB)
# dist/assets/index-[hash].css  (~52 kB, gzip: ~8.8 kB)
# dist/assets/index-[hash].js   (~387 kB, gzip: ~108 kB)""")

add_heading_2("6.2 Deployment Strategy & Hosting Options:")

add_body("Option A: High-Performance Nginx Web Server (Virtual Machine / Bare Metal)")
add_code_snippet("""server {
    listen 80;
    server_name bookstore.yourdomain.com;
    root /var/www/bookhaven/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache immutable static assets
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|eot|ttf|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}""")

add_body("Option B: Multi-Stage Docker Container Deployment")
add_code_snippet("""# Stage 1: Build compilation
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production Nginx Server
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]""")

add_body("Option C: Cloud Native Serverless / Edge Deployment")
add_bullet("IBM Cloud Code Engine: Deploy container directly from IBM Container Registry (ICR).")
add_bullet("Cloudflare Pages / Vercel / Netlify: Connect Git repository with build command 'npm run build' and output directory 'dist'.")
add_bullet("AWS S3 + CloudFront: Sync dist/ directory to S3 bucket configured for static web hosting and CloudFront CDN distribution with 404 error response routing to /index.html.")

# Section 7
add_heading_1("7. CI/CD Automated Pipeline & Production Best Practices")
add_bullet("Automated Linting & Typecheck: Run 'tsc --noEmit' in pre-commit hooks and CI pipelines to prevent type regressions.")
add_bullet("Security Hardening: Enforce HTTPS, Strict-Transport-Security (HSTS), Content-Security-Policy (CSP), and X-Frame-Options headers.")
add_bullet("Performance Optimization: Serve fonts via preconnect, lazy-load images below the fold, and leverage immutable asset hashing.")
add_bullet("Error Monitoring & Observability: Integrate client-side telemetry (Sentry / Datadog) to track client exceptions and transaction latency.")

# Save output document
output_doc_path = os.path.abspath("BookHaven_Architecture_and_Engineering_Guide.docx")
doc.save(output_doc_path)
print(f"Document successfully saved at: {output_doc_path}")
