from django.forms.models import model_to_dict
from rest_framework import serializers
from rest_framework.authentication import authenticate
from users.models import User, Profile
from school.models import (
    Program, 
    Course, 
    CourseMaterial, 
    CourseResult, 
    Registration, 
    Result, 
    Notification
)
from transaction.models import Payment, Fee

 
class LoginSerializer(serializers.Serializer):
    """
    This serializer defines two fields for authentication:
      * username
      * password.
    It will try to authenticate the user with when validated.
    """
    # reference_number = serializers.CharField(
    #     label="Reference number",
    #     write_only=True
    # )
    username = serializers.CharField(
        label="Username",
        write_only=True
    )
    password = serializers.CharField(
        label="Password",
        # This will be used when the DRF browsable API is enabled
        style={'input_type': 'password'},
        trim_whitespace=False,
        write_only=True
    )

    def validate(self, attrs):
        # Take username and password from request
        username = attrs.get('username')
        password = attrs.get('password')

        if username and password:
            # Try to authenticate the user using Django auth framework.
            user = authenticate(request=self.context.get('request'),
                                username=username, password=password)
            if not user:
                # If we don't have a regular user, raise a ValidationError
                msg = 'Access denied: wrong username or password.'
                raise serializers.ValidationError(msg, code='authorization')
        else:
            msg = 'Both "username" and "password" are required.'
            raise serializers.ValidationError(msg, code='authorization')
        # We have a valid user, put it in the serializer's validated_data.
        # It will be used in the view.
        attrs['user'] = user
        return attrs
    
  
class UserSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = User
        fields = ('username', 'reference_number', 'total_fees','fee_paid', 'fees_balance')
        

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ("__all__")
        
    
class ProgramSerializer(serializers.ModelSerializer):
    course = CourseSerializer
    class Meta:
        model = Program
        fields = ("__all__")

# For handing the students Profile information 
class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    program = ProgramSerializer()
    class Meta:
        model = Profile
        fields = ("user", "program", "indexnum", "contact", "email")
 
      
class CourseResultSerializer(serializers.ModelSerializer):
    course = CourseSerializer()
    class Meta:
        model = CourseResult
        fields = ('course', 'examscore', 'ca', 'total', 'grade')
        
    def total(self, obj):
        return obj.examscore + obj.ca
    
    
    def grade(self, obj):
        total = obj.total
        if total > 80:
            return 'A'
        elif 75 < total <= 80:
            return 'B+'
        elif 70 < total <= 75:
            return 'B'
        elif 65 < total <= 70:
            return 'C+'
        elif 60 < total <= 65:
            return 'C'
        elif 55 < total <= 60:
            return 'D+'
        elif 50 < total <= 55:
            return 'D'
        elif 0 <= total <= 50:
            return 'F'
        else:
            return 'Invalid Grade'

class ResultSerializer(serializers.ModelSerializer):
    result_courseresult = CourseResultSerializer(many=True)
    # course = CourseSerializer()
    # results = serializers.SerializerMethodField()
    user = UserSerializer()
    
    
    class Meta:
        model = Result
        fields = ('user', 'result_courseresult', 'semester', 'year', 'level', 'course')
        
    # def get_results(self, obj):
    #     print(obj.results)
    #     return obj.results

  
class RegistrationSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    course = CourseSerializer(many=True)
    class Meta:
        model = Registration
        fields = ("user", "course")
             

class NotificationSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    class Meta:
        model = Notification
        fields = ("__all__")


class CourseMaterialSerializer(serializers.ModelSerializer):
    course = CourseSerializer()
    fileload = serializers.FileField()
    program = ProgramSerializer()
    class Meta:
        model = CourseMaterial
        fields = ("course", "fileload", "program")    
   
   

   
# For handing the students fees payment information  
class FeeSerializer(serializers.ModelSerializer):
    total_fees = serializers.StringRelatedField()
    program = ProgramSerializer()
    class Meta:
        model = Fee
        fields = ("program","total_fees")
  

class PaymentSerializer(serializers.ModelSerializer):
    fees = FeeSerializer()
    user = UserSerializer()
    class Meta:
        model = Payment
        fields = ("fees", "user","date","amount")
    
           
