# from django.urls import path
# from . import views

# urlpatterns = [

#     path(
#         "enquiries/",
#         views.enquiry_list_create,
#         name="enquiry-list-create",
#     ),

#     path(
#         "enquiries/my/",
#         views.my_enquiries,
#         name="my-enquiries",
#     ),

#     path(
#         "enquiries/all/",
#         views.all_enquiries,
#         name="all-enquiries",
#     ),

#     path(
#         "enquiries/<int:pk>/",
#         views.enquiry_detail,
#         name="enquiry-detail",
#     ),
# ]





from django.urls import path
from . import views

urlpatterns = [

    # ENQUIRIES
    path(
        "enquiries/",
        views.enquiry_list_create,
        name="enquiry-list-create",
    ),

    path(
        "enquiries/my/",
        views.my_enquiries,
        name="my-enquiries",
    ),

    path(
        "enquiries/all/",
        views.all_enquiries,
        name="all-enquiries",
    ),

    path(
        "enquiries/<int:pk>/reply/",
        views.reply_enquiry,
        name="reply-enquiry",
    ),

    path(
        "enquiries/<int:pk>/",
        views.enquiry_detail,
        name="enquiry-detail",
    ),

    # CONTACT MESSAGES
    path(
        "contact-messages/",
        views.contact_messages,
        name="contact-messages",
    ),

    # NEW API
    path(
        "contact-messages/my/",
        views.my_contact_messages,
        name="my-contact-messages",
    ),

    path(
        "contact-messages/all/",
        views.all_contact_messages,
        name="all-contact-messages",
    ),

    path(
        "contact-messages/<int:pk>/reply/",
        views.reply_contact_message,
        name="reply-contact-message",
    ),

    path(
        "contact-messages/<int:pk>/",
        views.contact_message_detail,
        name="contact-message-detail",
    ),
]

