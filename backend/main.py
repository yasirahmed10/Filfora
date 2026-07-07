import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from database import engine, Base, SessionLocal
import models
import auth
from routes import auth as auth_router, menu, reservations, reviews, gallery, offers, contact

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Filfora Restaurant API",
    description="Backend API for Filfora Restaurant food menu, reservations, and admin panel management.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Sub-Routers
app.include_router(auth_router.router, prefix="/api")
app.include_router(menu.router, prefix="/api")
app.include_router(reservations.router, prefix="/api")
app.include_router(reviews.router, prefix="/api")
app.include_router(gallery.router, prefix="/api")
app.include_router(offers.router, prefix="/api")
app.include_router(contact.router, prefix="/api")

# Serve local static upload folder
static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
os.makedirs(os.path.join(static_dir, "uploads"), exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Filfora Restaurant API. Visit /docs for swagger documentation."}


# Seed Database on Startup
@app.on_event("startup")
def seed_data():
    db = SessionLocal()
    try:
        # 1. Seed Admin User
        admin_email = "admin@filfora.com"
        admin_user = db.query(models.User).filter(models.User.email == admin_email).first()
        if not admin_user:
            hashed_pw = auth.get_password_hash("filfora123")
            admin_user = models.User(
                email=admin_email,
                hashed_password=hashed_pw,
                full_name="Filfora Chef Admin",
                role="admin"
            )
            db.add(admin_user)
            db.commit()
            print("[SEED] Admin user seeded successfully! (admin@filfora.com / filfora123)")

        # 2. Seed Categories
        categories_data = [
            {"name": "Starters", "slug": "starters", "description": "Delectable bites to start your dining experience"},
            {"name": "Tandoor Specials", "slug": "tandoor", "description": "Authentic clay oven roasted delicacies"},
            {"name": "Biryani & Rice", "slug": "biryani", "description": "Aromatic, long-grain basmati rice preparations"},
            {"name": "Pizza & Burgers", "slug": "pizza-burgers", "description": "Artisanal stone-baked pizzas and juicy burgers"},
            {"name": "Desserts", "slug": "desserts", "description": "Sweet indulgences to complete your feast"},
            {"name": "Beverages", "slug": "beverages", "description": "Refreshing mocktails, juices, and soft drinks"}
        ]
        
        category_map = {}
        for cat_data in categories_data:
            cat = db.query(models.Category).filter(models.Category.slug == cat_data["slug"]).first()
            if not cat:
                cat = models.Category(**cat_data)
                db.add(cat)
                db.commit()
                db.refresh(cat)
            category_map[cat_data["slug"]] = cat.id

        # 3. Seed Menu Items
        menu_items_data = [
            # Starters
            {
                "category_id": category_map["starters"],
                "name": "Crispy Chilli Babycorn",
                "description": "Crisp babycorn tossed in a spicy, tangy Indo-Chinese sauce with onions and bell peppers.",
                "price": 280.0,
                "image_url": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
                "is_veg": True,
                "is_non_veg": False,
                "is_bestseller": True,
                "spice_level": 2,
                "is_available": True
            },
            {
                "category_id": category_map["starters"],
                "name": "Golden Fried Prawns",
                "description": "Jumbo prawns butterflied, crumbed in panko, and deep fried to golden perfection. Served with sweet chilli dip.",
                "price": 420.0,
                "image_url": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
                "is_veg": False,
                "is_non_veg": True,
                "is_bestseller": False,
                "spice_level": 1,
                "is_available": True
            },
            # Tandoor
            {
                "category_id": category_map["tandoor"],
                "name": "Paneer Tikka Multani",
                "description": "Cottage cheese cubes marinated in a rich cream, cashew, and herb mixture, skewered with bell peppers and roasted in the clay tandoor.",
                "price": 340.0,
                "image_url": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
                "is_veg": True,
                "is_non_veg": False,
                "is_bestseller": True,
                "spice_level": 1,
                "is_available": True
            },
            {
                "category_id": category_map["tandoor"],
                "name": "Tandoori Chicken Lal Qila",
                "description": "Half chicken marinated in yogurt, Kashmiri red chillies, and secret spice blend, roasted in charcoal embers.",
                "price": 380.0,
                "image_url": "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
                "is_veg": False,
                "is_non_veg": True,
                "is_bestseller": True,
                "spice_level": 3,
                "is_available": True
            },
            # Biryani
            {
                "category_id": category_map["biryani"],
                "name": "Filfora Signature Mutton Biryani",
                "description": "Tender pieces of goat meat slow-cooked with basmati rice, saffron, clarified butter, and choice spices. True Lucknow style dumpukht.",
                "price": 480.0,
                "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
                "is_veg": False,
                "is_non_veg": True,
                "is_bestseller": True,
                "spice_level": 2,
                "is_available": True
            },
            # Pizza & Burgers
            {
                "category_id": category_map["pizza-burgers"],
                "name": "Artisanal Margherita Pizza",
                "description": "Fresh hand-stretched sourdough, organic San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil, and extra virgin olive oil.",
                "price": 360.0,
                "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
                "is_veg": True,
                "is_non_veg": False,
                "is_bestseller": False,
                "spice_level": 0,
                "is_available": True
            },
            # Desserts
            {
                "category_id": category_map["desserts"],
                "name": "Gajar ka Halwa & Vanilla Gelato",
                "description": "Warm, slow-cooked grated carrot pudding cooked with whole milk, ghee, and dry fruit, served with a scoop of premium vanilla bean gelato.",
                "price": 180.0,
                "image_url": "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
                "is_veg": True,
                "is_non_veg": False,
                "is_bestseller": True,
                "spice_level": 0,
                "is_available": True
            },
            # Beverages
            {
                "category_id": category_map["beverages"],
                "name": "Royal saffron Lassi",
                "description": "Thick, churned yogurt sweetened and flavored with saffron strands, cardamom, and garnished with chopped pistachios.",
                "price": 120.0,
                "image_url": "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
                "is_veg": True,
                "is_non_veg": False,
                "is_bestseller": False,
                "spice_level": 0,
                "is_available": True
            }
        ]
        
        for item_data in menu_items_data:
            item = db.query(models.MenuItem).filter(models.MenuItem.name == item_data["name"]).first()
            if not item:
                item = models.MenuItem(**item_data)
                db.add(item)
                db.commit()
        print("[SEED] Menu items seeded successfully!")

        # 4. Seed Reviews
        reviews_data = [
            {
                "name": "Ananya Sharma",
                "rating": 5,
                "comment": "Absolutely outstanding! The Mutton Biryani was exceptionally flavorful, tender and aromatic. The gold accents in the decor really make the space feel premium and elegant. A 10/10 dining experience!",
                "is_approved": True,
                "is_featured": True
            },
            {
                "name": "Rajesh Verma",
                "rating": 5,
                "comment": "Wonderful ambiance, great food. The Tandoori Chicken was roasted to perfection—crisp on the outside and juicy inside. Courteous staff and quick reservation confirmation. Highly recommended for family dinners.",
                "is_approved": True,
                "is_featured": True
            },
            {
                "name": "Sophie Dubois",
                "rating": 4,
                "comment": "Lovely place. The Margherita Pizza is truly artisanal. A very warm atmosphere and excellent dessert selection. Will definitely visit again.",
                "is_approved": True,
                "is_featured": False
            }
        ]
        
        for rev_data in reviews_data:
            rev = db.query(models.Review).filter(models.Review.name == rev_data["name"]).first()
            if not rev:
                rev = models.Review(**rev_data)
                db.add(rev)
                db.commit()
        print("[SEED] Customer reviews seeded successfully!")

        # 5. Seed Offers
        offers_data = [
            {
                "title": "Welcome Discount",
                "description": "Get 10% off on your first dine-in reservation or takeaway order. Offer valid on a minimum bill of 1000.",
                "code": "FILFORA10",
                "discount_percentage": 10,
                "active_until": "2026-12-31"
            },
            {
                "title": "Festive Celebration combo",
                "description": "Enjoy a special discount of 15% on Biryani & Tandoor combo dishes during weekends.",
                "code": "FEAST15",
                "discount_percentage": 15,
                "active_until": "2026-08-30"
            }
        ]
        
        for off_data in offers_data:
            off = db.query(models.Offer).filter(models.Offer.code == off_data["code"]).first()
            if not off:
                off = models.Offer(**off_data)
                db.add(off)
                db.commit()
        print("[SEED] Seasonal offers seeded successfully!")

        # 6. Seed Gallery Items
        gallery_data = [
            {
                "title": "Chef's Signature plating",
                "category": "food",
                "media_url": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Rustic Clay Oven Naan",
                "category": "food",
                "media_url": "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Traditional Mutton Biryani Pot",
                "category": "food",
                "media_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Crispy Tandoori Platter",
                "category": "food",
                "media_url": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Private Lounge Seating",
                "category": "interior",
                "media_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Premium Dining Hall",
                "category": "interior",
                "media_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Cozy Booth Seating",
                "category": "interior",
                "media_url": "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Golden Hour Terrace dining",
                "category": "seating",
                "media_url": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Lush Garden Dining Table",
                "category": "seating",
                "media_url": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Special Birthday Setup",
                "category": "events",
                "media_url": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            },
            {
                "title": "Private Party Decor",
                "category": "events",
                "media_url": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
                "media_type": "image"
            }
        ]
        
        for gal_data in gallery_data:
            item = db.query(models.GalleryItem).filter(models.GalleryItem.title == gal_data["title"]).first()
            if not item:
                item = models.GalleryItem(**gal_data)
                db.add(item)
                db.commit()
            else:
                if item.media_url != gal_data["media_url"]:
                    item.media_url = gal_data["media_url"]
                    db.commit()
        print("[SEED] Gallery items seeded successfully!")

    except Exception as e:
        print(f"[SEED ERROR] {e}")
    finally:
        db.close()
