from rest_framework.generics import CreateAPIView
from .models import User
from .serializers import CreateUserSerializer
from drf_spectacular.utils import extend_schema
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView


@extend_schema(tags=['Auth Api\'s'])
class UserRegisterView(CreateAPIView):
    queryset = User.objects.all()
    serializer_class = CreateUserSerializer
    

@extend_schema(tags=['Auth Api\'s'])
class UserLoginView(TokenObtainPairView):
    serializer_class = TokenObtainPairSerializer
