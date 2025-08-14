from django.contrib import admin
from .models import (
    Fee,
    Payment
)


# Register your models here.

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('user','fees', 'amount','date')

@admin.register(Fee)
class FeeAdmin(admin.ModelAdmin):
    list_display = ('program', 'academic', 'sports', 'src', 'exams','others', 'total_fees')



