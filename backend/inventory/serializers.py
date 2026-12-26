from rest_framework import serializers

from .models import Ingredient


class IngredientSerializer(serializers.ModelSerializer):
    is_low_stock = serializers.SerializerMethodField()

    class Meta:
        model = Ingredient
        fields = [
            "id",
            "name",
            "unit",
            "quantity_on_hand",
            "reorder_level",
            "is_low_stock",
        ]

    def get_is_low_stock(self, obj):
        return obj.quantity_on_hand <= obj.reorder_level
