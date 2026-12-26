from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def health_check(request):
    return JsonResponse({"status": "ok", "service": "FOOD CITY RESTAURANT"})


urlpatterns = [
    path("", health_check, name="root-health"),
    path("admin/", admin.site.urls),
    path("api/health/", health_check, name="health"),
    path("api-auth/", include("rest_framework.urls")),
    path("api/accounts/", include("accounts.urls")),
    path("api/menu/", include("menu.urls")),
    path("api/inventory/", include("inventory.urls")),
    path("api/orders/", include("orders.urls")),
]