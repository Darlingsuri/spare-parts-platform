from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session 
from sqlalchemy import or_

from app.api import deps
from app.db.session import get_db
from app.models.product import SparePart, Model, Appliance, Brand, part_compatibility
from app.schemas.product import SparePart as PartSchema, SparePartCreate, Appliance as ApplianceSchema, Brand as BrandSchema, Model as ModelSchema
from app.models.user import User

router = APIRouter()

# PUBLIC ENDPOINTS

@router.get("/parts", response_model=List[PartSchema])
def read_parts(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    appliance_id: Optional[int] = None,
    brand_id: Optional[int] = None,
    model_id: Optional[int] = None,
):
    query = db.query(SparePart).filter(SparePart.is_active == True)
    
    if search:
        query = query.filter(or_(SparePart.name.ilike(f"%{search}%"), SparePart.sku.ilike(f"%{search}%")))
    
    if appliance_id:
        # Complex join for compatibility or category
        pass 
        
    if model_id:
        query = query.join(SparePart.compatible_models).filter(Model.id == model_id)
        
    parts = query.offset(skip).limit(limit).all()
    return parts

@router.get("/parts/{part_id}", response_model=PartSchema)
def read_part(part_id: int, db: Session = Depends(get_db)):
    part = db.query(SparePart).filter(SparePart.id == part_id).first()
    if not part:
        raise HTTPException(status_code=404, detail="Part not found")
    return part

@router.get("/appliances", response_model=List[ApplianceSchema])
def read_appliances(db: Session = Depends(get_db)):
    return db.query(Appliance).all()

@router.get("/brands", response_model=List[BrandSchema])
def read_brands(db: Session = Depends(get_db)):
    return db.query(Brand).all()

@router.get("/models", response_model=List[ModelSchema])
def read_models(db: Session = Depends(get_db), brand_id: Optional[int] = None, appliance_id: Optional[int] = None):
    query = db.query(Model)
    if brand_id:
        query = query.filter(Model.brand_id == brand_id)
    if appliance_id:
        query = query.filter(Model.appliance_id == appliance_id)
    return query.all()

# ADMIN / INVENTORY MANAGER ENDPOINTS

@router.post("/parts", response_model=PartSchema)
def create_part(
    *,
    db: Session = Depends(get_db),
    part_in: SparePartCreate,
    current_user: User = Depends(deps.get_current_inventory_manager),
):
    part_data = part_in.dict(exclude={"compatible_model_ids"})
    db_obj = SparePart(**part_data)
    
    if part_in.compatible_model_ids:
        models = db.query(Model).filter(Model.id.in_(part_in.compatible_model_ids)).all()
        db_obj.compatible_models = models
        
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj
