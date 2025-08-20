from rest_framework import serializers
from .models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


# register user serializers
class CreateUserSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(max_length= 20)
    class Meta:
        model = User
        fields = ['username','email','password','confirm_password']
        extra_kwargs = {'password': {'write_only': True}}
        

    def validate(self, attrs:dict):
        password = attrs.get('password')
        confirm_password = attrs.get('confirm_password')
        email = attrs.get('email')
        if password != confirm_password:
            raise serializers.ValidationError("Password and confirm password do not match")
        if User.objects.filter(email=email).exists():
            raise serializers.ValidationError("Email already exists")
        return attrs

    def create(self, validated_data:dict):
        username = validated_data.get('username')
        email = validated_data.get('email')
        password = validated_data.get('password')
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )
        return user
    