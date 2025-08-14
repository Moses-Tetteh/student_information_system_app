from django.contrib import admin
from .models import User, Profile
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import Group
from django.utils.translation import gettext as _

# Register your models here.

admin.site.unregister(Group)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user','indexnum','contact','schcontact','email','schemail','dob')


@admin.register(User)
class UserAdmin(UserAdmin):
    list_display = ('reference_number', 'username', 'fee_paid','fees_balance', 'total_fees')
    fieldsets = (
        (None, {"fields": ('reference_number', "username", "password")}),
        (_("Permissions"), {"fields": (
                "is_active", "is_staff", "is_superuser", "user_permissions",
            ), },
        ),
        (_("Important dates"), {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": ("reference_number", "username", "password1", "password2"),
            },
        ),
    )
    list_filter = ("is_staff", "is_active",)
    search_fields = ("username", "reference_number",)
    ordering = ("reference_number",)
    filter_horizontal = (
        "user_permissions",
    )

