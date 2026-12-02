from PIL import Image, ImageDraw, ImageFont
import os

# Create canvas: 2400 x 1450 px for high DPI clarity
W, H = 2400, 1450
img = Image.new("RGBA", (W, H), (248, 250, 252, 255)) # Soft background
draw = ImageDraw.Draw(img)

# Try loading standard TrueType fonts
try:
    font_title = ImageFont.truetype("arialbd.ttf", 34)
    font_section = ImageFont.truetype("arialbd.ttf", 26)
    font_box_header = ImageFont.truetype("arialbd.ttf", 20)
    font_box_sub = ImageFont.truetype("arial.ttf", 16)
    font_badge = ImageFont.truetype("arialbd.ttf", 15)
except Exception:
    font_title = ImageFont.load_default()
    font_section = ImageFont.load_default()
    font_box_header = ImageFont.load_default()
    font_box_sub = ImageFont.load_default()
    font_badge = ImageFont.load_default()

def draw_rounded_card(d, x, y, w, h, radius, fill_color, border_color=None, border_width=2):
    d.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=fill_color, outline=border_color, width=border_width)

def draw_cylinder(d, x, y, w, h, fill_color, border_color):
    cap_h = 16
    d.ellipse([x, y, x + w, y + cap_h], fill=fill_color, outline=border_color, width=2)
    d.rectangle([x, y + cap_h // 2, x + w, y + h - cap_h // 2], fill=fill_color)
    d.line([x, y + cap_h // 2, x, y + h - cap_h // 2], fill=border_color, width=2)
    d.line([x + w, y + cap_h // 2, x + w, y + h - cap_h // 2], fill=border_color, width=2)
    d.ellipse([x, y + h - cap_h, x + w, y + h], fill=fill_color, outline=border_color, width=2)

def draw_text_centered(d, text, cx, cy, font, fill):
    bbox = d.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    d.text((cx - tw / 2, cy - th / 2), text, font=font, fill=fill)

# ==================== MAIN TITLE HEADER ====================
draw_rounded_card(draw, 50, 30, W - 100, 70, 16, (255, 255, 255, 255), (203, 213, 225, 255), 2)
draw_text_centered(draw, "BookHaven — Full-Stack Architecture & System Data Flow Diagram", W // 2, 65, font_title, (15, 23, 42, 255))

# ==================== LEFT COLUMN: LAYER 1 PRESENTATION ====================
L1_X, L1_Y, L1_W, L1_H = 50, 120, 1680, 1280
draw_rounded_card(draw, L1_X, L1_Y, L1_W, L1_H, 20, (255, 255, 255, 255), (16, 185, 129, 255), 3)

# Header Bar for Layer 1
draw.rounded_rectangle([L1_X, L1_Y, L1_X + L1_W, L1_Y + 50], radius=20, fill=(16, 185, 129, 255))
draw.rectangle([L1_X, L1_Y + 25, L1_X + L1_W, L1_Y + 50], fill=(16, 185, 129, 255))
draw_text_centered(draw, "1. PRESENTATION LAYER (UI / UX) — React 18 + TypeScript + Tailwind CSS", L1_X + L1_W // 2, L1_Y + 25, font_section, (255, 255, 255, 255))

# 1.1 Top Router Node
R_W, R_H = 360, 60
R_X = L1_X + (L1_W - R_W) // 2
R_Y = L1_Y + 75
draw_rounded_card(draw, R_X, R_Y, R_W, R_H, 12, (240, 253, 244, 255), (22, 163, 74, 255), 2)
draw_text_centered(draw, "React Router DOM v6.28", R_X + R_W // 2, R_Y + 20, font_box_header, (22, 101, 52, 255))
draw_text_centered(draw, "Client-Side Declarative Routing Shell", R_X + R_W // 2, R_Y + 42, font_box_sub, (100, 116, 139, 255))

# Arrow from Router to MainLayout Shell
draw.line([R_X + R_W // 2, R_Y + R_H, R_X + R_W // 2, R_Y + R_H + 35], fill=(22, 163, 74, 255), width=3)
draw.polygon([(R_X + R_W // 2 - 6, R_Y + R_H + 35), (R_X + R_W // 2 + 6, R_Y + R_H + 35), (R_X + R_W // 2, R_Y + R_H + 45)], fill=(22, 163, 74, 255))

# 1.2 MainLayout Shell Node
M_W, M_H = 380, 65
M_X = L1_X + (L1_W - M_W) // 2
M_Y = R_Y + R_H + 45
draw_rounded_card(draw, M_X, M_Y, M_W, M_H, 12, (220, 252, 231, 255), (21, 128, 61, 255), 2)
draw_text_centered(draw, "MainLayout Shell", M_X + M_W // 2, M_Y + 22, font_box_header, (20, 83, 45, 255))
draw_text_centered(draw, "Sticky Header • Drawers • Toast Hub • Footer", M_X + M_W // 2, M_Y + 45, font_box_sub, (22, 101, 52, 255))

# 1.3 Sub-component Nodes (Grid of 8 cards: 2 rows of 4 cards)
sub_cards = [
    ("Sticky Navbar & Search", "Live 250ms Debounced Query", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Home Page View", "Hero • Bestsellers • Carousel", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Books Catalog Listing", "Faceted Filters • Sort • Badges", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Book Details Page", "Multi-Image • Specs • Reviews", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Shopping Cart & Drawer", "Quantity • $50 Free Shipping", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Checkout Page", "Address • Tier • Luhn Payment", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Profile & Orders", "Order Status • Address Manager", (236, 253, 245, 255), (16, 185, 129, 255)),
    ("Reading Wishlist", "Saved Books • 1-Click Move", (236, 253, 245, 255), (16, 185, 129, 255)),
]

GRID_Y1 = M_Y + M_H + 60
GRID_Y2 = GRID_Y1 + 140
CARD_W, CARD_H = 370, 100
COLS = 4
COL_GAP = (L1_W - 80 - COLS * CARD_W) // (COLS - 1)

# Horizontal distribution bus line
BUS_Y = M_Y + M_H + 30
draw.line([M_X + M_W // 2, M_Y + M_H, M_X + M_W // 2, BUS_Y], fill=(16, 185, 129, 255), width=3)
draw.line([L1_X + 40 + CARD_W // 2, BUS_Y, L1_X + L1_W - 40 - CARD_W // 2, BUS_Y], fill=(16, 185, 129, 255), width=3)

for idx, (title, sub, bg, border) in enumerate(sub_cards):
    col = idx % COLS
    row = idx // COLS
    cx = L1_X + 40 + col * (CARD_W + COL_GAP)
    cy = GRID_Y1 if row == 0 else GRID_Y2

    # Drop connector lines
    if row == 0:
        draw.line([cx + CARD_W // 2, BUS_Y, cx + CARD_W // 2, cy], fill=(16, 185, 129, 255), width=2)
        draw.polygon([(cx + CARD_W // 2 - 5, cy - 6), (cx + CARD_W // 2 + 5, cy - 6), (cx + CARD_W // 2, cy)], fill=(16, 185, 129, 255))
    else:
        # Connect row 2 from row 1 card above
        prev_cy = GRID_Y1
        draw.line([cx + CARD_W // 2, prev_cy + CARD_H, cx + CARD_W // 2, cy], fill=(16, 185, 129, 255), width=2)
        draw.polygon([(cx + CARD_W // 2 - 5, cy - 6), (cx + CARD_W // 2 + 5, cy - 6), (cx + CARD_W // 2, cy)], fill=(16, 185, 129, 255))

    draw_rounded_card(draw, cx, cy, CARD_W, CARD_H, 12, bg, border, 2)
    draw_text_centered(draw, title, cx + CARD_W // 2, cy + 32, font_box_header, (15, 23, 42, 255))
    draw_text_centered(draw, sub, cx + CARD_W // 2, cy + 62, font_box_sub, (71, 85, 105, 255))

# UI / UX Feature Highlights Box
H_BOX_Y = GRID_Y2 + CARD_H + 40
H_BOX_W = L1_W - 80
draw_rounded_card(draw, L1_X + 40, H_BOX_Y, H_BOX_W, 200, 14, (248, 250, 252, 255), (203, 213, 225, 255), 2)
draw_text_centered(draw, "⚡ Presentation Layer Features & Interaction Highlights", L1_X + L1_W // 2, H_BOX_Y + 28, font_box_header, (15, 23, 42, 255))

bullets = [
    "• Responsive Mobile-First Design: Auto-collapsing slide-over drawers, adaptive grid/list view, touch carousels.",
    "• Real-Time Feedback: Skeleton loading cards, empty states with call-to-actions, instant toast notifications.",
    "• Accessible Typography & Polish: Book 3D shadows, Merriweather serif accents, and WCAG AA contrast ratios."
]
for i, b in enumerate(bullets):
    draw.text((L1_X + 70, H_BOX_Y + 65 + i * 38), b, font=font_box_sub, fill=(51, 65, 85, 255))

# ==================== RIGHT COLUMN: LAYERS 2, 3, 4 ====================
R_COL_X = 1760
R_COL_W = 590

# ----------------- LAYER 2: STATE & CONTEXT LAYER (BLUE) -----------------
L2_Y = 120
L2_H = 390
draw_rounded_card(draw, R_COL_X, L2_Y, R_COL_W, L2_H, 20, (255, 255, 255, 255), (59, 130, 246, 255), 3)
draw.rounded_rectangle([R_COL_X, L2_Y, R_COL_X + R_COL_W, L2_Y + 45], radius=20, fill=(37, 99, 235, 255))
draw.rectangle([R_COL_X, L2_Y + 22, R_COL_X + R_COL_W, L2_Y + 45], fill=(37, 99, 235, 255))
draw_text_centered(draw, "2. STATE & REACT CONTEXT LAYER", R_COL_X + R_COL_W // 2, L2_Y + 22, font_box_header, (255, 255, 255, 255))

l2_items = [
    ("CartContext", "Items, Subtotal, 8% Tax, Promo Engine, $50 Free Shipping"),
    ("AuthContext", "User Profile, Auth State, Address Book Management"),
    ("WishlistContext", "Saved Books Queue, 1-Click Move All to Bag"),
    ("ToastContext", "Global Async Notification Queue & Auto-Dismiss"),
]

for i, (title, sub) in enumerate(l2_items):
    iy = L2_Y + 60 + i * 76
    draw_rounded_card(draw, R_COL_X + 20, iy, R_COL_W - 40, 64, 10, (239, 246, 255, 255), (147, 197, 253, 255), 1)
    draw.text((R_COL_X + 35, iy + 10), title, font=font_box_header, fill=(30, 58, 138, 255))
    draw.text((R_COL_X + 35, iy + 36), sub, font=font_badge, fill=(71, 85, 105, 255))

# Arrow Layer 1 -> Layer 2
draw.line([L1_X + L1_W, 280, R_COL_X, 280], fill=(59, 130, 246, 255), width=3)
draw.polygon([(R_COL_X - 10, 274), (R_COL_X - 10, 286), (R_COL_X, 280)], fill=(59, 130, 246, 255))

# ----------------- LAYER 3: SERVICE & API LAYER (PURPLE) -----------------
L3_Y = L2_Y + L2_H + 35
L3_H = 390
draw_rounded_card(draw, R_COL_X, L3_Y, R_COL_W, L3_H, 20, (255, 255, 255, 255), (139, 92, 246, 255), 3)
draw.rounded_rectangle([R_COL_X, L3_Y, R_COL_X + R_COL_W, L3_Y + 45], radius=20, fill=(124, 58, 237, 255))
draw.rectangle([R_COL_X, L3_Y + 22, R_COL_X + R_COL_W, L3_Y + 45], fill=(124, 58, 237, 255))
draw_text_centered(draw, "3. ASYNCHRONOUS SERVICE & API LAYER", R_COL_X + R_COL_W // 2, L3_Y + 22, font_box_header, (255, 255, 255, 255))

l3_items = [
    ("bookService", "getBooks(), getBookById(), getCategories(), addReview()"),
    ("orderService", "createOrder(), validatePromo(), getUserOrders()"),
    ("authService", "login(), register(), logout(), forgotPassword()"),
    ("api.ts (Axios)", "Interceptors, Bearer Token Injection, Global Error Traps"),
]

for i, (title, sub) in enumerate(l3_items):
    iy = L3_Y + 60 + i * 76
    draw_rounded_card(draw, R_COL_X + 20, iy, R_COL_W - 40, 64, 10, (245, 243, 255, 255), (196, 181, 253, 255), 1)
    draw.text((R_COL_X + 35, iy + 10), title, font=font_box_header, fill=(76, 29, 149, 255))
    draw.text((R_COL_X + 35, iy + 36), sub, font=font_badge, fill=(71, 85, 105, 255))

# Arrow Layer 2 -> Layer 3
draw.line([R_COL_X + R_COL_W // 2, L2_Y + L2_H, R_COL_X + R_COL_W // 2, L3_Y], fill=(124, 58, 237, 255), width=3)
draw.polygon([(R_COL_X + R_COL_W // 2 - 6, L3_Y - 10), (R_COL_X + R_COL_W // 2 + 6, L3_Y - 10), (R_COL_X + R_COL_W // 2, L3_Y)], fill=(124, 58, 237, 255))

# ----------------- LAYER 4: PERSISTENCE & MOCK STORAGE (AMBER) -----------------
L4_Y = L3_Y + L3_H + 35
L4_H = 430
draw_rounded_card(draw, R_COL_X, L4_Y, R_COL_W, L4_H, 20, (255, 255, 255, 255), (245, 158, 11, 255), 3)
draw.rounded_rectangle([R_COL_X, L4_Y, R_COL_X + R_COL_W, L4_Y + 45], radius=20, fill=(217, 119, 6, 255))
draw.rectangle([R_COL_X, L4_Y + 22, R_COL_X + R_COL_W, L4_Y + 45], fill=(217, 119, 6, 255))
draw_text_centered(draw, "4. PERSISTENCE & MOCK DATA LAYER", R_COL_X + R_COL_W // 2, L4_Y + 22, font_box_header, (255, 255, 255, 255))

l4_items = [
    ("mockBooks.ts", "20+ Rich Book Entities with ISBN, Pages, Stock, Rating"),
    ("mockCategories.ts", "8 Genre Models with Icons, Accent Colors, Counts"),
    ("mockPromos.ts", "Active Vouchers (WELCOME10, BOOKWORM20, SAVE5)"),
    ("Browser LocalStorage", "Keys: bookhaven_cart_items, bookhaven_orders"),
]

for i, (title, sub) in enumerate(l4_items):
    iy = L4_Y + 60 + i * 86
    draw_cylinder(draw, R_COL_X + 25, iy, 42, 60, (254, 243, 199, 255), (217, 119, 6, 255))
    draw_rounded_card(draw, R_COL_X + 80, iy, R_COL_W - 100, 60, 10, (254, 243, 199, 255), (252, 211, 77, 255), 1)
    draw.text((R_COL_X + 95, iy + 8), title, font=font_box_header, fill=(120, 53, 15, 255))
    draw.text((R_COL_X + 95, iy + 32), sub, font=font_badge, fill=(146, 64, 14, 255))

# Arrow Layer 3 -> Layer 4
draw.line([R_COL_X + R_COL_W // 2, L3_Y + L3_H, R_COL_X + R_COL_W // 2, L4_Y], fill=(217, 119, 6, 255), width=3)
draw.polygon([(R_COL_X + R_COL_W // 2 - 6, L4_Y - 10), (R_COL_X + R_COL_W // 2 + 6, L4_Y - 10), (R_COL_X + R_COL_W // 2, L4_Y)], fill=(217, 119, 6, 255))

# Save image
output_path = os.path.abspath("BookHaven_Architecture_Diagram.png")
img.save(output_path, "PNG", quality=95)
print(f"Diagram image generated at: {output_path}")
