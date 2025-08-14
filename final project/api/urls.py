from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import *


router = DefaultRouter()
# router.register(r'', RegistrationView)
# router.register(r'', FeeView)

urlpatterns = [
    path('auth/login/<id>/', LoginView.as_view(), name='login'),
    path('user/<str:id>/profile/', ProfileView.as_view(), name='user_profile' ),
    path('users/<str:id>/registration/', RegistrationView.as_view(), name='registration' ),
    path('user/<str:id>/courses/', CourseView.as_view(), name='courses'),
    path('user/<str:id>/courseresult/', CourseResultView.as_view(), name='courseresult'),
    # path('user/fees/', FeeView.as_view(), name='fees'),
    path('user/<str:id>/fees/', FeeView.as_view(), name='fees'),
    path('user/<str:id>/payments/', PaymentView.as_view(), name="user_payments"),
    # path('user/fees/payments/', PaymentView.as_view(), name="user_payments"),
    path('user/<str:id>/results/',ResultView.as_view(), name="user_result"),
    # path('user/results/',CourseResultView.as_view(), name="CourseResult"), 
    
    # path('Registration/<str:id>/',include(router.urls)),
    
    path('course/<str:id>/materials/',CourseMaterialView.as_view(), name="course_materials"),
    path('notificstions/',NotificationView.as_view(), name="Notification"),
]

