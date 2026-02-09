from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BridgeViewSet

router = DefaultRouter()
router.register(r'bridges', BridgeViewSet, basename='bridge')

urlpatterns = [
    path('', include(router.urls)),
]
