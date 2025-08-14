from django.db import models
from django.utils.translation import gettext_lazy as _
from django.utils import timezone
from django.conf import settings


User = settings.AUTH_USER_MODEL

# Create your models here.

class Program(models.Model):
    DEPARTMENT_CHOICES = (
        ('computer science',_('computer science')),
        ('computer engineering',_('computer engineering')),
        ('Information Technology',_('Information Technology')),
    )
    department = models.CharField(_("deparment"), max_length=100, choices=DEPARTMENT_CHOICES)
    name       = models.CharField(_("program"), max_length=50,)
    
    
    class Meta:
        verbose_name = 'Program'
        verbose_name_plural = 'Programs'
        
    @property
    def current_fees(self):
        return self.program_fees.last()
    
    @property
    def fees(self):
        return self.program_fees.all()
        
        
        
    def __str__(self):
        return f'{self.name}'
        
class Course(models.Model):
    code     = models.CharField(_("course code "), max_length=50)
    title    = models.CharField(_("course name"), max_length=50)
    lecturer = models.CharField(_("lecturer's name"), max_length=50)
    program  = models.ForeignKey(Program, verbose_name=_("program"), on_delete=models.CASCADE, related_name="program_courses")
    hours    = models.CharField(_("credit hours"), max_length=2)
    # user = models.ForeignKey(User, verbose_name=_("user"), on_delete=models.CASCADE) 
    
    class Meta:
        verbose_name = 'Course'
        verbose_name_plural = 'Courses'
    
    
    def __str__(self):
        return f'{self.title}({self.code})({self.hours}), {self.lecturer}'
    
class Registration(models.Model):
    course = models.ManyToManyField(Course, verbose_name=_("course"), related_name="course_registration")
    dor    = models.DateField(_("date of registration"), default=timezone.now)
    user   = models.ForeignKey(User, verbose_name=_("user"), on_delete=models.CASCADE, related_name="user_registrations")

    class Meta:
        verbose_name = 'Registration'
        verbose_name_plural = 'Registrations'
        
    # @property
    # def totalHours(self):
    #     hours = 0
    #     total_credits = self.course.hours.all()
    #     for hour in total_credits:
    #         hours += hour
            
    #     return hours
    
    def __str__(self):
        return f'{self.course}, {self.dor}, {self.user}'

class Result(models.Model):
    user     = models.ForeignKey(User, verbose_name=_("user"), on_delete=models.CASCADE, related_name="user_results")
    course   = models.ManyToManyField(Course, verbose_name=_("course"), through="CourseResult")
    semester = models.CharField(_("semester"), max_length=50)
    year     = models.CharField(_("academic year"), max_length=25)
    level    = models.CharField(_("level"), max_length=5)

    class Meta:
        verbose_name = 'Result'
        verbose_name_plural = 'Results'
        
    @property
    def results(self):
        return self.result_courseresult.all()
    
    def __str__(self):
        return f'{self.user}({self.course}), {self.semester}'

class CourseResult(models.Model):
    result    = models.ForeignKey(Result, verbose_name=_("result"), on_delete=models.CASCADE, related_name="result_courseresult")
    course    = models.ForeignKey(Course, verbose_name=_("course"), on_delete=models.CASCADE, related_name="course_courseresult")
    examscore = models.SmallIntegerField(_("exams score"), default=0)
    ca        = models.SmallIntegerField(_("continuing assesment"), default=0)
    
    class Meta:
        verbose_name = 'CourseResult'
        verbose_name_plural = 'CourseResults'
    
    @property
    def total(self):
        return self.examscore + self.ca
    
    @property
    def grade(self):
        total = self.total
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

    def __str__(self):
        return f'{self.course}({self.examscore}, {self.ca}), {self.result}, {self.total}, {self.grade}'
    
class Notification(models.Model):
    user = models.ForeignKey(User, verbose_name=_("info owner"), 
                             on_delete=models.CASCADE, 
                             related_name="user_notifications")
    program = models.ForeignKey(Program, verbose_name=_("program"), 
                                on_delete=models.CASCADE, 
                                related_name="programn_notification")
    img = models.ImageField(upload_to='notifications/')
    title = models.CharField(_("title"), max_length=200 )
    body = models.CharField(_("body"), max_length=2000 )
    date = models.DateField(_("date"), default=timezone.now)
    
    class Meta:
        ordering = ('-date',)

    def __str__(self):
        return f'{self.user}, {self.title},{self.body}'
    
class CourseMaterial(models.Model):
    program = models.ForeignKey(Program, verbose_name=_("program"), on_delete=models.CASCADE, related_name="program_coursematerial")
    course  = models.ForeignKey(Course, verbose_name=_("course"), on_delete=models.CASCADE, related_name="coursematerial_course")
    fileload = models.FileField(_("file"), upload_to="courses/", max_length=100)

    class Meta:
        verbose_name = 'CourseMaterial'
        verbose_name_plural = 'CourseMaterials'   
    
    def __str__(self):
        return f'{self.program}({self.course}), {self.fileload}'
    