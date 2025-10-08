from django.contrib import admin
from .models import Imodel

#Register your models here.
class Admin(admin.ModelAdmin):
    admin.site.register(Imodel)