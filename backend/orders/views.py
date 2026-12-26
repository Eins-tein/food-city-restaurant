from rest_framework import permissions, viewsets

from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        role = getattr(user, "role", "")
        qs = Order.objects.select_related("customer").prefetch_related("items__menu_item")
        if user.is_superuser or user.is_staff or role in ("STAFF", "MANAGER"):
            return qs
        return qs.filter(customer=user)
