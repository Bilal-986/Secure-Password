from rest_framework import serializers
from .models import Password


class PasswordSerializer(serializers.ModelSerializer):
    """Serializer for password management."""
    
    password = serializers.CharField(write_only=True, required=False)
    decrypted_password = serializers.CharField(read_only=True)
    
    class Meta:
        model = Password
        fields = [
            'id', 'site_name', 'username', 'password', 
            'decrypted_password', 'notes', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
    
    def create(self, validated_data):
        password_text = validated_data.pop('password', None)
        password_obj = Password.objects.create(**validated_data)
        if password_text:
            password_obj.set_password(password_text)
            password_obj.save()
        return password_obj
    
    def update(self, instance, validated_data):
        password_text = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        
        if password_text:
            instance.set_password(password_text)
        
        instance.save()
        return instance
    
    def to_representation(self, instance):
        """Custom representation to include decrypted password when requested."""
        data = super().to_representation(instance)
        # Only include decrypted password if specifically requested
        if self.context.get('include_password', False):
            data['decrypted_password'] = instance.get_password()
        else:
            data.pop('decrypted_password', None)
        return data


class PasswordListSerializer(serializers.ModelSerializer):
    """Serializer for password list (without decrypted password)."""
    
    class Meta:
        model = Password
        fields = ['id', 'site_name', 'username', 'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class PasswordDetailSerializer(serializers.ModelSerializer):
    """Serializer for password detail (with decrypted password)."""
    
    decrypted_password = serializers.CharField(read_only=True)
    
    class Meta:
        model = Password
        fields = [
            'id', 'site_name', 'username', 'decrypted_password', 
            'notes', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data['decrypted_password'] = instance.get_password()
        return data 