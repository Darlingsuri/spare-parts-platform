from sqlalchemy import Column, Integer, String, ForeignKey, Table, Float, Text, Boolean
from sqlalchemy.orm import relationship
from app.db.session import Base

# Many-to-Many for Compatibility
part_compatibility = Table(
    "part_compatibility",
    Base.metadata,
    Column("part_id", Integer, ForeignKey("spare_parts.id"), primary_key=True),
    Column("model_id", Integer, ForeignKey("models.id"), primary_key=True),
)

class Appliance(Base):
    __tablename__ = "appliances"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True) # e.g., Washing Machine
    slug = Column(String, unique=True, index=True)

class Brand(Base):
    __tablename__ = "brands"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True) # e.g., Samsung
    logo_url = Column(String, nullable=True)

class Model(Base):
    __tablename__ = "models"
    id = Column(Integer, primary_key=True, index=True)
    model_number = Column(String, unique=True, index=True) # e.g., WA80N
    year = Column(Integer, nullable=True)
    
    brand_id = Column(Integer, ForeignKey("brands.id"))
    appliance_id = Column(Integer, ForeignKey("appliances.id"))
    
    brand = relationship("Brand")
    appliance = relationship("Appliance")
    compatible_parts = relationship("SparePart", secondary=part_compatibility, back_populates="compatible_models")

class SparePart(Base):
    __tablename__ = "spare_parts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    sku = Column(String, unique=True, index=True)
    description = Column(Text)
    price = Column(Float, nullable=False)
    stock_quantity = Column(Integer, default=0)
    low_stock_threshold = Column(Integer, default=5)
    image_url = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    
    # Category could be appliance type, or a separate category table. 
    # For now, let's keep it simple or map to Appliance indirectly via compatibility.
    # But usually parts have a category like "Motor", "Filter".
    # Let's add a Category field or table. For simplicity, string for now.
    category = Column(String, index=True) 

    compatible_models = relationship("Model", secondary=part_compatibility, back_populates="compatible_parts")
    order_items = relationship("OrderItem", back_populates="part")
