# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import IsAuthenticated
# from rest_framework.response import Response
# from rest_framework import status

# from .models import Enquiry
# from .serializers import EnquirySerializer


# @api_view(["GET", "POST"])
# def enquiry_list_create(request):

#     if request.method == "GET":

#         if request.user.is_authenticated:

#             enquiries = Enquiry.objects.filter(
#                 user=request.user
#             ).order_by("-created_at")

#         else:

#             enquiries = Enquiry.objects.none()

#         serializer = EnquirySerializer(
#             enquiries,
#             many=True,
#         )

#         return Response(serializer.data)

#     if request.method == "POST":

#         serializer = EnquirySerializer(data=request.data)

#         if serializer.is_valid():

#             user = (
#                 request.user
#                 if request.user.is_authenticated
#                 else None
#             )

#             enquiry = serializer.save(user=user)

#             return Response(
#                 {
#                     "message": "Enquiry submitted successfully",
#                     "data": EnquirySerializer(enquiry).data,
#                 },
#                 status=status.HTTP_201_CREATED,
#             )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST,
#         )


# @api_view(["GET"])
# @permission_classes([IsAuthenticated])
# def my_enquiries(request):

#     enquiries = Enquiry.objects.filter(
#         user=request.user
#     ).order_by("-created_at")

#     serializer = EnquirySerializer(
#         enquiries,
#         many=True,
#     )

#     return Response(serializer.data)


# # ADMIN ENQUIRIES API
# @api_view(["GET"])
# @permission_classes([IsAuthenticated])
# def all_enquiries(request):

#     enquiries = Enquiry.objects.all().order_by("-created_at")

#     serializer = EnquirySerializer(
#         enquiries,
#         many=True,
#     )

#     return Response(serializer.data)


# @api_view(["GET", "PATCH", "DELETE"])
# @permission_classes([IsAuthenticated])
# def enquiry_detail(request, pk):

#     try:

#         enquiry = Enquiry.objects.get(
#             pk=pk,
#             user=request.user,
#         )

#     except Enquiry.DoesNotExist:

#         return Response(
#             {"message": "Enquiry not found"},
#             status=status.HTTP_404_NOT_FOUND,
#         )

#     if request.method == "GET":

#         serializer = EnquirySerializer(enquiry)

#         return Response(serializer.data)

#     if request.method == "PATCH":

#         serializer = EnquirySerializer(
#             enquiry,
#             data=request.data,
#             partial=True,
#         )

#         if serializer.is_valid():

#             serializer.save()

#             return Response(
#                 {
#                     "message": "Enquiry updated successfully",
#                     "data": serializer.data,
#                 }
#             )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST,
#         )

#     if request.method == "DELETE":

#         enquiry.delete()

#         return Response(
#             {"message": "Enquiry deleted successfully"},
#             status=status.HTTP_200_OK,
#         )







from django.utils.timezone import now

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import (
    Enquiry,
    ContactMessage,
)

from .serializers import (
    EnquirySerializer,
    ContactMessageSerializer,
)


# =========================================================
# ENQUIRY APIs
# =========================================================

@api_view(["GET", "POST"])
def enquiry_list_create(request):

    if request.method == "GET":

        if request.user.is_authenticated:

            enquiries = Enquiry.objects.filter(
                user=request.user
            ).order_by("-created_at")

        else:

            enquiries = Enquiry.objects.none()

        serializer = EnquirySerializer(
            enquiries,
            many=True,
        )

        return Response(serializer.data)

    if request.method == "POST":

        serializer = EnquirySerializer(
            data=request.data
        )

        if serializer.is_valid():

            user = (
                request.user
                if request.user.is_authenticated
                else None
            )

            enquiry = serializer.save(user=user)

            return Response(
                {
                    "message": "Enquiry submitted successfully",
                    "data": EnquirySerializer(enquiry).data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_enquiries(request):

    enquiries = Enquiry.objects.filter(
        user=request.user
    ).order_by("-created_at")

    serializer = EnquirySerializer(
        enquiries,
        many=True,
    )

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def all_enquiries(request):

    enquiries = Enquiry.objects.all().order_by("-created_at")

    serializer = EnquirySerializer(
        enquiries,
        many=True,
    )

    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def reply_enquiry(request, pk):

    try:

        enquiry = Enquiry.objects.get(pk=pk)

    except Enquiry.DoesNotExist:

        return Response(
            {"message": "Enquiry not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    admin_reply = request.data.get("admin_reply")

    if not admin_reply:

        return Response(
            {"message": "Reply message is required"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    enquiry.admin_reply = admin_reply

    enquiry.status = "Replied"

    enquiry.reply_seen = False

    enquiry.replied_at = now()

    enquiry.save()

    serializer = EnquirySerializer(enquiry)

    return Response(
        {
            "message": "Reply sent successfully",
            "data": serializer.data,
        }
    )


@api_view(["GET", "PATCH", "DELETE"])
@permission_classes([IsAuthenticated])
def enquiry_detail(request, pk):

    try:

        enquiry = Enquiry.objects.get(
            pk=pk,
            user=request.user,
        )

    except Enquiry.DoesNotExist:

        return Response(
            {"message": "Enquiry not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    if request.method == "GET":

        serializer = EnquirySerializer(enquiry)

        return Response(serializer.data)

    if request.method == "PATCH":

        serializer = EnquirySerializer(
            enquiry,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "message": "Enquiry updated successfully",
                    "data": serializer.data,
                }
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )

    if request.method == "DELETE":

        enquiry.delete()

        return Response(
            {"message": "Enquiry deleted successfully"},
            status=status.HTTP_200_OK,
        )


# =========================================================
# CONTACT MESSAGE APIs
# =========================================================

@api_view(["GET", "POST"])
def contact_messages(request):

    if request.method == "GET":

        if request.user.is_authenticated:

            messages = ContactMessage.objects.filter(
                user=request.user
            ).order_by("-created_at")

        else:

            messages = ContactMessage.objects.none()

        serializer = ContactMessageSerializer(
            messages,
            many=True,
        )

        return Response(serializer.data)

    if request.method == "POST":

        serializer = ContactMessageSerializer(
            data=request.data
        )

        if serializer.is_valid():

            user = (
                request.user
                if request.user.is_authenticated
                else None
            )

            message = serializer.save(user=user)

            return Response(
                {
                    "message": "Contact message submitted successfully",
                    "data": ContactMessageSerializer(message).data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


# NEW API
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_contact_messages(request):

    messages = ContactMessage.objects.filter(
        user=request.user
    ).order_by("-created_at")

    serializer = ContactMessageSerializer(
        messages,
        many=True,
    )

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def all_contact_messages(request):

    messages = ContactMessage.objects.all().order_by("-created_at")

    serializer = ContactMessageSerializer(
        messages,
        many=True,
    )

    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def reply_contact_message(request, pk):

    try:

        message = ContactMessage.objects.get(pk=pk)

    except ContactMessage.DoesNotExist:

        return Response(
            {"message": "Contact message not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    admin_reply = request.data.get("admin_reply")

    if not admin_reply:

        return Response(
            {"message": "Reply message is required"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    message.admin_reply = admin_reply

    message.status = "Replied"

    message.reply_seen = False

    message.replied_at = now()

    message.save()

    serializer = ContactMessageSerializer(message)

    return Response(
        {
            "message": "Reply sent successfully",
            "data": serializer.data,
        }
    )


@api_view(["GET", "PATCH", "DELETE"])
@permission_classes([IsAuthenticated])
def contact_message_detail(request, pk):

    try:

        message = ContactMessage.objects.get(
            pk=pk,
            user=request.user,
        )

    except ContactMessage.DoesNotExist:

        return Response(
            {"message": "Contact message not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    if request.method == "GET":

        serializer = ContactMessageSerializer(message)

        return Response(serializer.data)

    if request.method == "PATCH":

        serializer = ContactMessageSerializer(
            message,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "message": "Contact message updated successfully",
                    "data": serializer.data,
                }
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )

    if request.method == "DELETE":

        message.delete()

        return Response(
            {"message": "Contact message deleted successfully"},
            status=status.HTTP_200_OK,
        )

