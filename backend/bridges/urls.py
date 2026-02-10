
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BridgeViewSet

router = DefaultRouter()


urlpatterns = [
    path('',BridgeViewSet.as_view({'get': 'list', 'post': 'create','delete': 'destroy'}), name='bridge-list'),
]
