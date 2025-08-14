
from django.contrib.auth import login
from django.views.generic import DetailView
from rest_framework import generics, viewsets
from rest_framework import permissions
from rest_framework.authentication import SessionAuthentication, BasicAuthentication
from rest_framework.generics import ListAPIView, RetrieveAPIView, ListCreateAPIView, UpdateAPIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import (
    LoginSerializer, UserSerializer, ProfileSerializer, RegistrationSerializer, CourseResultSerializer,
    ResultSerializer, NotificationSerializer, CourseMaterialSerializer, CourseSerializer, CourseResult,
    PaymentSerializer, FeeSerializer
)

from users.models import User, Profile 
from school.models import (
    Course, CourseMaterial, CourseResult, Registration, Result, Notification
)
from transaction.models import Payment, Fee


# Create your views here.


# For handling the profile of a student
class ProfileView(APIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    
    def get(self, request, *args, **kwargs):
        profile = Profile.objects.filter(user__reference_number=kwargs['id']).first()
        profile_dict = {
            'index': profile.indexnum,
            'username': profile.user.username,
            'contact': profile.contact,
            'email': profile.email,
            'program': profile.program.name,
            'department': profile.program.department,
        }
        return Response(profile_dict)
    
# The main authentication model from django itself but just used for testing and nothing else.
class UserView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = User.objects.all()
    serializer_class = UserSerializer
    # def get_queryset(self):
    #     return super().get_queryset().filter(pk=self.request.user.pk)


# The main authentication implementation fo the whole system
class LoginView(APIView):
    # This view should be accessible also for unauthenticated users.
    serializer_class = LoginSerializer
    permission_classes = (permissions.AllowAny,)

    # How to configure to use the a reference number to be able to generate the username when the reference number matches to any in the database
    def get(self, request, format=None, *args, **kwargs):
        ref_number = kwargs['id']
        user = {
            'ref_number': ref_number,
            'username': "",
            'is_active': False,
            'is_staff': False,
        }
        if not ref_number:
            return Response(None, status=305)
        try:
            _user = User.objects.get(reference_number=ref_number)
            user['username'] = _user.username
            user['is_active'] = _user.is_active
            user['is_staff'] = _user.is_staff
        except User.DoesNotExist as e:
            return Response(None, status=305)
        return Response(user)
    
    # Allowing user to be able to type his or her login credentials which is a post request ot the database
    def post(self, request, format=None, *args, **kwargs):
        serializer = LoginSerializer(data=self.request.data,
            context={ 'request': self.request })
        print(serializer)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        print(user)
        login(request, user)
        return Response(None)


# Is not able to handle the registration of courses by a student 
class RegistrationView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Registration.objects.all()
    serializer_class = RegistrationSerializer
    
    def get(self, request, *args, **kwargs):
        registrations = Registration.objects.filter(user__reference_number=kwargs['id'])
        
        registration_list = []
        for registration in registrations:
            registration_dict = {
                'courses': [
                    {
                        'code': course.code,
                        'title': course.title,
                        'lecturer': course.lecturer,
                        'hours': course.hours,
                    }
                    for course in registration.course.all()
                ],
                # 'title': registration.title,
                # 'lecturer': registration.lecturer,
                # 'hours': registration.hours,
            }
            registration_list.append(registration_dict)
            # print(registration_list)
            print(registration_dict)
        
        return Response(registration_list)



# Not function at this moment  
class CourseResultView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = CourseResult.objects.all()
    serializer_class = CourseResultSerializer
    # def get_queryset(self):
    #     return super().get_queryset().filter(pk=self.request.user.)


# For handling the results for course 

class ResultView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Result.objects.all()
    serializer_class = ResultSerializer
    
    def get(self, request, *args, **kwargs):
        results = Result.objects.filter(user__reference_number=kwargs['id'])
        result_list = []
        for result in results:
            result_dict = {
                'courses': [
                    {
                        'code': course.code,
                        'title': course.title,
                        'hours': course.hours,
                    }
                    for course in result.course.all()
                ],
                'courseresults': [
                    {
                        'ca': courseresult.ca,  # Accessing ca of the first related object
                        'examscore': courseresult.examscore,
                        'total': courseresult.total,
                        'grade': courseresult.grade,
                    }
                    for courseresult in result.result_courseresult.all()
                ]
            }
            result_list.append(result_dict)
            
        print(result_dict)
        print(result_dict)
        return Response(result_list)


# For handling the notification 
class NotificationView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    parser_classes = (MultiPartParser,FormParser)
    
    # override the defualt create method to handle the notifiction data to sent to the frontend 
    def create(self, request, *args, **kwargs):
        title = request.data['title']
        body = request.data['body']
        img  = request.data['img']
        date = request.data['date']
        user = request.data['user']
        
        Notification.objects.create(title=title, body=body, date=date, img=img, user=user)
        return Response("Notification created successfully", status=status.HTTP_201_OK)

# For handling the course course materials
class CourseView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    
    # def get_queryset(self):
    #     return super().get_queryset().filter(user__reference_number=self.request.user.user_registrations.reference_number)
       
       
class CourseMaterialView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = CourseMaterial.objects.all()
    serializer_class = CourseMaterialSerializer
    
    print(queryset)
    


# Contains the fees to be paid by a student but it is not integrated to the frontend
class FeeView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Fee.objects.all()
    serializer_class = FeeSerializer
    
    # def get_queryset(self):
    #     return super().get_queryset().filter(pk=self.request.user.pk)


# For handling the Fees payments of students 
class PaymentView(ListAPIView):
    permission_classes = (permissions.AllowAny,)
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    
    # Overide the default get method to return a dictionary instead of an array with the properties to display
    def get(self, request, *args, **kwargs):
        payment = Payment.objects.filter(user__reference_number=kwargs['id']).first()
        payment_dict = {
            'date': payment.date,
            'amount': payment.amount,
            'fees_balance': payment.user.fees_balance,
            'total_fees': payment.fees.total_fees,
            'fee_paid': payment.user.fee_paid,
            # 'fee_paid': payment.user.fee_paid,
        }
        
        print(payment_dict)
        return Response(payment_dict)
    

# class PaymentView(ListAPIView):
#     permission_classes = (permissions.AllowAny,)
#     queryset = Payment.objects.all()
#     serializer_class = PaymentSerializer
    
#     def get(self, request, *args, **kwargs):
#         payment = payment = Payment.objects.filter(user__reference_number=kwargs['id']).first()
        
#         payment_list= []
#         for payments in payment:
#             payment_dict = {
#                 'user_fee': [
#                     {
#                         "total_fees" : user_fee.total_fees,
#                         "fee_paid" : user_fee.fee_paid,
#                     }
#                     for user_fee in payment.user.all()
#                 ],
#                 'fee':[
#                     {
#                         'total_fees': fee.total_fees,
#                     }
#                     for fee in payment.fees.all()
#                 ],
#                 'date' : payment.date,
#                 'amount': payment.amount,
                
#             }
#             payment_list.append(payment_dict)
            
#         return Response(payment_list)
    
    





    