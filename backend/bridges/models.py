from django.contrib.gis.db import models

# Create your models here.


class Bridge(models.Model):
    bridge_id = models.AutoField(max_length=10,primary_key=True)
    name = models.CharField(max_length=100)
    location = models.PointField(srid=4326)