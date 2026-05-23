from django.contrib import admin
from .models import FAQ, PlatformHighlight


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ['question', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['question']


@admin.register(PlatformHighlight)
class PlatformHighlightAdmin(admin.ModelAdmin):
    list_display = ['title', 'display_order', 'is_active']
    list_filter = ['is_active']
    search_fields = ['title']