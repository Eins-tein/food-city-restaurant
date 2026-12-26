from django.db import models

# Create your models here.



class Ingredient(models.Model):
    name = models.CharField(max_length=120, unique=True)
    unit = models.CharField(max_length=30, default="kg")
    quantity_on_hand = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    reorder_level = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} ({self.quantity_on_hand} {self.unit})"