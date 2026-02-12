
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BridgeViewSet

router = DefaultRouter()


urlpatterns = [
    path('', BridgeViewSet.as_view({
            'get': 'list',
            'post': 'create'
        }), name='bridge-list'),

        # Détail + Modifier + Supprimer
    path('<str:pk>/', BridgeViewSet.as_view({  # 👈 str car bridge_id est un CharField
            'get': 'retrieve',
            'put': 'update',
            'patch': 'partial_update',
            'delete': 'destroy'
        }), name='bridge-detail'),
]
