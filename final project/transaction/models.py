import datetime
from django.db import models
from django.utils.translation import gettext_lazy as _
from django.utils import timezone
from django.conf import settings
from school.models import Program


User = settings.AUTH_USER_MODEL

# Create your models here.

class Fee(models.Model):
    program  = models.ForeignKey(Program, verbose_name=_("program"), on_delete=models.CASCADE, related_name="program_fees")
    academic = models.DecimalField(_("academic fees"), max_digits=8, decimal_places=2)
    sports   = models.DecimalField(_("sports fees"), max_digits=8, decimal_places=2)
    src      = models.DecimalField(_("src fees"), max_digits=8, decimal_places=2)
    exams    = models.DecimalField(_("examination fees"), max_digits=8, decimal_places=2)
    others   = models.DecimalField(_("others fees"), max_digits=8, decimal_places=2)
    date = models.DateTimeField(_("Date of fee assign"), auto_now_add=True)

    class Meta:
        verbose_name = 'Fee'
        verbose_name_plural = 'Fees'
        
    class Meta:
        ordering = ('-date',)
        
    @property
    def total_fees(self):
        return self.academic + self.sports + self.src + self.exams + self.others

    def __str__(self):
        return f'{self.program.name}({self.total_fees})'
    
class Payment(models.Model):
    user   = models.ForeignKey(User, verbose_name=_("user"), on_delete=models.CASCADE, related_name="user_payments")
    fees   = models.ForeignKey(Fee, verbose_name=_("fees"), on_delete=models.CASCADE, related_name="fees_payment")
    amount = models.DecimalField(_("amount"), max_digits=8, decimal_places=2)
    date   = models.DateField(default=timezone.now)

    class Meta:
        verbose_name = 'Payment'
        verbose_name_plural = 'Payments'

    def __str__(self):
        return f'{self.user}, {self.fees}({self.amount})'





