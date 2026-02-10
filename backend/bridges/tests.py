from django.test import TestCase
from .models import Bridge
from django.contrib.gis.geos import Point

# Create your tests here.

class BridgeModelTest(TestCase):
    def setUp(self):
        self.bridge = Bridge.objects.create(
            bridge_id="BRIDGE001",
            name="Test Bridge",
            location=Point(10.123456, 36.123456)  
        )

    def test_bridge_creation(self):
        self.assertEqual(self.bridge.name, "Test Bridge")
        self.assertEqual(self.bridge.bridge_id, "BRIDGE001")

    def test_bridge_update(self):
        self.bridge.name = "Updated Bridge"
        self.bridge.save()
        self.bridge.refresh_from_db()
        self.assertEqual(self.bridge.name, "Updated Bridge")
   
    def test_bridge_delete(self):
        bridge = Bridge.objects.get(bridge_id="BRIDGE001")
        bridge.delete()
        with self.assertRaises(Bridge.DoesNotExist):
            Bridge.objects.get(bridge_id="BRIDGE001")

    