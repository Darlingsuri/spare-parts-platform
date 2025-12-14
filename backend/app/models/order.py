from sqlalchemy import Column, Integer, String, ForeignKey, Float, DateTime, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.session import Base
import enum

class OrderStatus(str, enum.Enum):
    PENDING = "pending"
    PAID = "paid"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    total_amount = Column(Float, nullable=False)
    status = Column(Enum(OrderStatus), default=OrderStatus.PENDING)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    shipping_address = Column(String, nullable=False)
    payment_id = Column(String, nullable=True) # Razorpay Payment ID or Order ID

    user = relationship("app.models.user.User", back_populates="orders")
    items = relationship("OrderItem", back_populates="order")

class OrderItem(Base):
    __tablename__ = "order_items"
    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"))
    part_id = Column(Integer, ForeignKey("spare_parts.id"))
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False) # Price at time of purchase

    order = relationship("Order", back_populates="items")
    part = relationship("app.models.product.SparePart", back_populates="order_items")
