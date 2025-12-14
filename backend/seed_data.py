from app.db.session import SessionLocal, engine
from app.models.product import Appliance, Brand, Model, SparePart
from app.models.order import OrderItem
from app.models.user import User, UserRole
from app.core.security import get_password_hash
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def seed_data():
    db = SessionLocal()
    try:
        # Create Admin User
        admin_email = "admin@example.com"
        if not db.query(User).filter(User.email == admin_email).first():
            logger.info("Creating admin user...")
            admin = User(
                email=admin_email,
                hashed_password=get_password_hash("admin123"),
                full_name="Admin User",
                role=UserRole.ADMIN,
                is_active=True
            )
            db.add(admin)
            db.commit()

        # Create Appliances
        appliances = ["Washing Machine", "Refrigerator", "Microwave", "Air Conditioner"]
        app_objs = {}
        for name in appliances:
            if not db.query(Appliance).filter(Appliance.name == name).first():
                logger.info(f"Creating appliance: {name}")
                obj = Appliance(name=name, slug=name.lower().replace(" ", "-"))
                db.add(obj)
                db.commit()
                db.refresh(obj)
                app_objs[name] = obj
            else:
                app_objs[name] = db.query(Appliance).filter(Appliance.name == name).first()

        # Create Brands
        brands = ["LG", "Samsung", "Whirlpool", "Bosch"]
        brand_objs = {}
        for name in brands:
            if not db.query(Brand).filter(Brand.name == name).first():
                logger.info(f"Creating brand: {name}")
                obj = Brand(name=name)
                db.add(obj)
                db.commit()
                db.refresh(obj)
                brand_objs[name] = obj
            else:
                brand_objs[name] = db.query(Brand).filter(Brand.name == name).first()

        # Create Models
        models_data = [
            ("LG Front Load 8kg", "LG", "Washing Machine"),
            ("Samsung Double Door", "Samsung", "Refrigerator"),
            ("Whirlpool Magic Cook", "Whirlpool", "Microwave"),
            ("Bosch Inverter Split", "Bosch", "Air Conditioner")
        ]
        
        model_objs = []
        for m_name, b_name, a_name in models_data:
            if not db.query(Model).filter(Model.model_number == m_name).first():
                logger.info(f"Creating model: {m_name}")
                obj = Model(
                    model_number=m_name,
                    brand_id=brand_objs[b_name].id,
                    appliance_id=app_objs[a_name].id,
                    year=2024
                )
                db.add(obj)
                db.commit()
                db.refresh(obj)
                model_objs.append(obj)
            else:
                model_objs.append(db.query(Model).filter(Model.model_number == m_name).first())

        # Create Spare Parts
        parts_data = [
            {
                "name": "LG Original Motor",
                "sku": "LG-MOT-001",
                "price": 4500.00,
                "stock": 10,
                "desc": "Original BLDC Motor for LG Front Load Washing Machines.",
                "category": "Motor",
                "model_idx": 0 # LG Model
            },
            {
                "name": "Samsung Compressor",
                "sku": "SAM-COMP-005",
                "price": 8500.00,
                "stock": 5,
                "desc": "Digital Inverter Compressor for Samsung Refrigerators.",
                "category": "Compressor",
                "model_idx": 1 # Samsung Model
            },
            {
                "name": "Microwave Glass Plate",
                "sku": "UNI-GLASS-002",
                "price": 850.00,
                "stock": 50,
                "desc": "Universal turntable glass plate for microwaves.",
                "category": "Tray",
                "model_idx": 2 # Whirlpool Model
            }
        ]

        for p in parts_data:
            if not db.query(SparePart).filter(SparePart.sku == p["sku"]).first():
                logger.info(f"Creating part: {p['name']}")
                part = SparePart(
                    name=p["name"],
                    sku=p["sku"],
                    description=p["desc"],
                    price=p["price"],
                    stock_quantity=p["stock"],
                    category=p["category"],
                    is_active=True
                )
                # Add compatibility
                target_model = model_objs[p["model_idx"]]
                part.compatible_models.append(target_model)
                
                db.add(part)
                db.commit()

    except Exception as e:
        logger.error(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
