from rest_framework import serializers

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    menu_item_name = serializers.CharField(source="menu_item.name", read_only=True)

    class Meta:
        model = OrderItem
        fields = ["id", "menu_item", "menu_item_name", "quantity", "unit_price"]
        read_only_fields = ["unit_price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    customer_username = serializers.CharField(source="customer.username", read_only=True)
    total_amount = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            "id",
            "customer",
            "customer_username",
            "status",
            "created_at",
            "items",
            "total_amount",
        ]
        read_only_fields = ["customer", "created_at"]

    def get_total_amount(self, obj):
        return sum(item.quantity * item.unit_price for item in obj.items.all())

    def create(self, validated_data):
        items_data = validated_data.pop("items", [])
        request = self.context.get("request")
        order = Order.objects.create(customer=request.user, **validated_data)
        for item in items_data:
            menu_item = item["menu_item"]
            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                quantity=item.get("quantity", 1),
                unit_price=menu_item.price,
            )
        return order
