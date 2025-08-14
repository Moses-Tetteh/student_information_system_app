from django.contrib import admin
from .models import (
    Program, 
    Course, 
    Registration, 
    Result, 
    CourseResult,
    Notification,
    CourseMaterial
    )
# Register your models here.

class CourseResultInline(admin.TabularInline):
    model = CourseResult
    extra = 3
    readonly_fields = ('total','grade')
    list_display = ('result', 'course', 'exmascore', 'ca','total', 'grade')
    

@admin.register(Result)
class ResultAdmin(admin.ModelAdmin):
    inlines      = (CourseResultInline,)
    list_display = ('user', 'semester', 'year', 'level')
    

class CourseInline(admin.TabularInline):
    model = Course
    extra = 5
    list_display = ('code','title', 'lecturer', 'program', 'hours' )

@admin.register(Registration)
class RegistrationAdmin(admin.ModelAdmin):
    filter_horizontal = ('course',)
    list_display = ('dor', 'user')



@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    inlines      = (CourseInline,)
    list_display = ('department','name', 'current_fees', 'fees')
    
@admin.register(CourseMaterial)
class CourseMaterialAdmin(admin.ModelAdmin):
    list_display = ('program','course', 'fileload')
    
@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('user','img','title', 'body', 'date', 'program')


