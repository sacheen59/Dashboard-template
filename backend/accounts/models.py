from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    otp = models.CharField(max_length=6,blank=True,null=True)
    otp_created = models.DateTimeField(blank=True,null=True)

    def __str__(self):
        return self.username