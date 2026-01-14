from django.urls import path
from .views import ProductList, CartCreate

urlpatterns = [
    path('products/', ProductList.as_view(), name='product-list'), 
    path('cart/', CartCreate.as_view(), name='cart-save'),
]