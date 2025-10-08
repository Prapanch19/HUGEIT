from django.db import models
import os
# Create your models here.
class Imodel(models.Model):
    i=models.ImageField(upload_to='images/')

    def delete(self,*args,**kwargs):
        if self.i:
            if os.path.isfile(self.i.path):
                os.remove(self.i.path)
        super().delete(*args, **kwargs)