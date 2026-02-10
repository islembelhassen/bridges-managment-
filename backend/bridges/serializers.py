from rest_framework import serializers
from .models import  Bridge

class BridgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bridge
        fields = ['bridge_id', 'name', 'location']
        extra_kwargs = {
            'bridge_id': {'required': True, 'allow_blank': False}
        }