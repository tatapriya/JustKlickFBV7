from rest_framework import viewsets
from .models import FAQ, PlatformHighlight
from .serializers import FAQSerializer, PlatformHighlightSerializer


class FAQViewSet(viewsets.ModelViewSet):
    queryset = FAQ.objects.all().order_by('-created_at')
    serializer_class = FAQSerializer


class PlatformHighlightViewSet(viewsets.ModelViewSet):
    queryset = PlatformHighlight.objects.all().order_by('display_order')
    serializer_class = PlatformHighlightSerializer