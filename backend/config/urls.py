from pathlib import Path

from django.contrib import admin
from django.http import Http404, JsonResponse
from django.shortcuts import render
from django.urls import include, path
from django.views.generic import TemplateView
from django.views.static import serve

BASE_DIR = Path(__file__).resolve().parent.parent
REPO_DIR = BASE_DIR.parent
ASSETS_DIR = (REPO_DIR / "assets").resolve()

ALLOWED_PAGES = {
    "index.html",
    "menu.html",
    "order.html",
    "tracking.html",
    "pos.html",
    "reservations.html",
    "events.html",
    "login.html",
    "manager.html",
}


def health_check(request):
    return JsonResponse({"status": "ok", "service": "FOOD CITY RESTAURANT"})


def page_view(request, page_name):
    if page_name not in ALLOWED_PAGES:
        raise Http404("Page not found")
    return render(request, page_name)


def asset_view(request, path):
    target = (ASSETS_DIR / path).resolve()
    if not target.is_relative_to(ASSETS_DIR):
        raise Http404("Asset not found")
    return serve(request, path, document_root=ASSETS_DIR)


urlpatterns = [
    path("", TemplateView.as_view(template_name="index.html"), name="home"),
    path("assets/<path:path>", asset_view, name="assets"),
    path("<str:page_name>", page_view, name="html-page"),
    path("admin/", admin.site.urls),
    path("api/health/", health_check, name="health"),
    path("api-auth/", include("rest_framework.urls")),
    path("api/accounts/", include("accounts.urls")),
    path("api/menu/", include("menu.urls")),
    path("api/inventory/", include("inventory.urls")),
    path("api/orders/", include("orders.urls")),
]