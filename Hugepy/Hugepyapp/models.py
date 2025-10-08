from django.db import models

class School(models.Model):
    name=models.CharField(max_length = 20)
    mobileno=models.CharField(max_length = 10)
    
    def __str__(self):
        return self.name

class Student(models.Model):
    stdname=models.CharField(max_length=30)
    stdno=models.CharField(max_length=10)
    school=models.ForeignKey(School,on_delete=models.CASCADE)


