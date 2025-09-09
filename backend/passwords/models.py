from django.db import models
from django.conf import settings
from cryptography.fernet import Fernet
from django.utils import timezone
import base64


class Password(models.Model):
    """Model for storing encrypted passwords."""
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='passwords')
    site_name = models.CharField(max_length=100)
    username = models.CharField(max_length=100)
    encrypted_password = models.TextField()
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'passwords'
        ordering = ['-updated_at']
        unique_together = ['user', 'site_name', 'username']
    
    def __str__(self):
        return f"{self.site_name} - {self.username}"
    
    def encrypt_password(self, password):
        """Encrypt password before saving."""
        key = settings.ENCRYPTION_KEY.encode()
        cipher = Fernet(key)
        encrypted_data = cipher.encrypt(password.encode())
        return base64.b64encode(encrypted_data).decode()
    
    def decrypt_password(self):
        """Decrypt password for display."""
        try:
            # Check if encrypted_password is empty
            if not self.encrypted_password:
                return None
                
            key = settings.ENCRYPTION_KEY.encode()
            cipher = Fernet(key)
            encrypted_data = base64.b64decode(self.encrypted_password.encode())
            decrypted_data = cipher.decrypt(encrypted_data)
            return decrypted_data.decode()
        except Exception:
            return None
    
    def set_password(self, password):
        """Set encrypted password."""
        self.encrypted_password = self.encrypt_password(password)
    
    def get_password(self):
        """Get decrypted password."""
        return self.decrypt_password()
