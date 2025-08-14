from django.db import models
from django. db. models. signals import post_save
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager, make_password
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.utils.translation import gettext_lazy as _
from django.utils import timezone
from django.conf import settings
from school.models import Program
from transaction.models import Fee


# UserModel = settings.AUTH_USER_MODEL


class UserManagerCustom(BaseUserManager):
    use_in_migrations = True

    def _create_user(self, username, reference_number, password, **extra_fields):
        """
        Create and save a user with the given username, email, and password.
        """
        if not username:
            raise ValueError("username must be set")
        if not reference_number:
            raise ValueError("Reference number must be set")
        # Lookup the real model class from the global app registry so this
        # manager method can be used in migrations. This is fine because
        # managers are by definition working on the real model.
        user = self.model(username=username, reference_number=reference_number, **extra_fields)
        user.password = make_password(password)
        user.save(using=self._db)
        return user

    def create_user(self, username, reference_number, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", False)
        extra_fields.setdefault("is_superuser", False)
        return self._create_user(username, reference_number, password, **extra_fields)

    def create_superuser(self, username, reference_number, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self._create_user(username, reference_number, password, **extra_fields)


# Create your models here.

class User(AbstractBaseUser, PermissionsMixin):
    reference_number = models.CharField(_("reference_number"), max_length=50, unique=True)
    username_validator = UnicodeUsernameValidator
    username = models.CharField(
        _("username"),
        max_length=150,
        unique=True,
        help_text=_(
            "Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only."
        ),
        validators=[username_validator],
        error_messages={
            "unique": _("A user with that username already exists."),
        },
    )
    is_staff = models.BooleanField(
        _("staff status"),
        default=False,
        help_text=_("Designates whether the user can log into this admin site."),
    )
    is_active = models.BooleanField(
        _("active"),
        default=True,
        help_text=_(
            "Designates whether this user should be treated as active. "
            "Unselect this instead of deleting accounts."
        ),
    )
    date_joined = models.DateTimeField(_("date joined"), default=timezone.now)

    objects = UserManagerCustom()

    EMAIL_FIELD = None
    USERNAME_FIELD = "username"
    REQUIRED_FIELDS = ["reference_number"]

    class Meta:
        verbose_name = _("user")
        verbose_name_plural = _("users")
    
    @property
    def fee_paid(self):
        paid = 0
        payment = self.user_payments.all()
        for pmt in payment:
            paid += pmt.amount
            
        return paid
    
    @property
    def total_fees(self):
        _total = 0
        for fee in self.profile_user.program.fees:
            _total += fee.total_fees
        return _total
    
    @property
    def fees_balance(self):
        return self.fee_paid - self.total_fees

    def get_full_name(self):
        """
        Return the first_name plus the last_name, with a space in between.
        """
        full_name = "%s (%s)" % (self.username, self.reference_number)
        return full_name.strip()

    def get_short_name(self):
        """Return the short name for the user."""
        return self.username

    def get_absolute_url(self):
        return reverse("user", kwargs={"id": self.reference_number})
    

class Profile(models.Model):
    user       = models.OneToOneField(User, verbose_name=_("user"), on_delete=models.CASCADE, related_name="profile_user")
    indexnum   = models.CharField(_("index number"), max_length=10, null=True)
    program    = models.ForeignKey(Program, on_delete=models.CASCADE, verbose_name=_("program"), related_name='user_program')
    contact    = models.CharField(_("contact"), max_length=15, null=True)
    schcontact = models.CharField(_("school's contact"), max_length=15, null=True, blank=True)
    email      = models.EmailField(_("email"), max_length=254)
    schemail   = models.EmailField(_("school's email"), max_length=254)
    dob        = models.DateField(_("date of birth"))
    
    
    class Meta:
        verbose_name = 'Profile'
        verbose_name_plural = 'Profiles'
        unique_together = ('user','program')
        
    def __str__(self):
        return f'{self.user}, {self.indexnum}'
    
    def get_absolute_url(self):
        return reverse("user_profile", kwargs={"id": self.user.reference_number})
    
