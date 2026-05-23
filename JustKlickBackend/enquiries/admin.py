from django.contrib import admin

from .models import Enquiry, ContactMessage


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "phone",
        "listing_name",
        "category",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "category",
        "created_at",
    )

    search_fields = (
        "name",
        "phone",
        "email",
        "listing_name",
    )

    ordering = (
        "-created_at",
    )


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "phone",
        "email",
        "subject",
        "created_at",
    )

    list_filter = (
        "created_at",
    )

    search_fields = (
        "name",
        "phone",
        "email",
        "subject",
    )

    ordering = (
        "-created_at",
    )