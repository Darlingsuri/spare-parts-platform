from typing import List, Optional
from pydantic import BaseModel

# Appliance
class ApplianceBase(BaseModel):
    name: str
    slug: str

class ApplianceCreate(ApplianceBase):
    pass

class Appliance(ApplianceBase):
    id: int
    class Config:
        orm_mode = True

# Brand
class BrandBase(BaseModel):
    name: str
    logo_url: Optional[str] = None

class BrandCreate(BrandBase):
    pass

class Brand(BrandBase):
    id: int
    class Config:
        orm_mode = True

# Model
class ModelBase(BaseModel):
    model_number: str
    year: Optional[int] = None
    brand_id: int
    appliance_id: int

class ModelCreate(ModelBase):
    pass

class Model(ModelBase):
    id: int
    brand: Optional[Brand] = None
    appliance: Optional[Appliance] = None
    class Config:
        orm_mode = True

# Part
class SparePartBase(BaseModel):
    name: str
    sku: str
    description: Optional[str] = None
    price: float
    stock_quantity: int = 0
    low_stock_threshold: int = 5
    image_url: Optional[str] = None
    category: Optional[str] = None
    is_active: bool = True

class SparePartCreate(SparePartBase):
    compatible_model_ids: List[int] = []

class SparePartUpdate(SparePartBase):
    pass

class SparePart(SparePartBase):
    id: int
    compatible_models: List[Model] = []
    class Config:
        orm_mode = True
