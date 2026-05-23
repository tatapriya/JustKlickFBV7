from rest_framework.routers import DefaultRouter
from .views import FAQViewSet, PlatformHighlightViewSet

router = DefaultRouter()

router.register(r'faqs', FAQViewSet)
router.register(r'platform-highlights', PlatformHighlightViewSet)

urlpatterns = router.urls