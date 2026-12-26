from rest_framework import permissions, viewsets

from .models import Ingredient
from .serializers import IngredientSerializer


class IsStaffOrManager(permissions.BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        role = getattr(user, "role", "")
        return bool(user.is_superuser or user.is_staff or role in ("STAFF", "MANAGER"))


class IngredientViewSet(viewsets.ModelViewSet):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer
    permission_classes = [IsStaffOrManager]
