from rest_framework import serializers

from .models import FAQ, PlatformHighlight

from listings.models import Listing
from enquiries.models import Enquiry


class FAQSerializer(serializers.ModelSerializer):

    class Meta:
        model = FAQ
        fields = "__all__"


class PlatformHighlightSerializer(serializers.ModelSerializer):

    value = serializers.SerializerMethodField()

    suffix = serializers.SerializerMethodField()

    class Meta:
        model = PlatformHighlight
        fields = [
            "id",
            "title",
            "description",
            "icon",
            "display_order",
            "is_active",
            "value",
            "suffix",
        ]

    def get_suffix(self, obj):
        return "+"

    def get_value(self, obj):

        title = obj.title.lower()

        if "college" in title:
            return Listing.objects.count()

        elif "hostel" in title:
            return Listing.objects.count()

        elif "training" in title:
            return Listing.objects.count()

        elif "enquiries" in title:
            return Enquiry.objects.count()

        return 0