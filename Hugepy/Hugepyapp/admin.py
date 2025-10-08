from django.contrib import admin
from .models import School,Student

# Register your models here.
class Admin(admin.ModelAdmin):
    admin.site.register(School)
    admin.site.register(Student)