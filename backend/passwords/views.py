from rest_framework import status, generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Q
from django.utils import timezone
import secrets
import string
from .models import Password
from .serializers import (
    PasswordSerializer, 
    PasswordListSerializer, 
    PasswordDetailSerializer
)


class PasswordListCreateView(generics.ListCreateAPIView):
    """View for listing and creating passwords."""
    
    permission_classes = [IsAuthenticated]
    serializer_class = PasswordSerializer
    
    def get_queryset(self):
        return Password.objects.filter(user=self.request.user)
    
    def get_serializer_class(self):
        if self.request.method == 'GET':
            return PasswordListSerializer
        return PasswordSerializer
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class PasswordDetailView(generics.RetrieveUpdateDestroyAPIView):
    """View for retrieving, updating, and deleting passwords."""
    
    permission_classes = [IsAuthenticated]
    serializer_class = PasswordDetailSerializer
    
    def get_queryset(self):
        return Password.objects.filter(user=self.request.user)
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['include_password'] = True
        return context


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def generate_password(request):
    """Generate a strong password based on user preferences."""
    
    length = request.data.get('length', 12)
    include_uppercase = request.data.get('include_uppercase', True)
    include_lowercase = request.data.get('include_lowercase', True)
    include_numbers = request.data.get('include_numbers', True)
    include_symbols = request.data.get('include_symbols', True)
    
    # Validate length
    if not isinstance(length, int) or length < 8 or length > 50:
        return Response(
            {'error': 'Password length must be between 8 and 50 characters'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Build character set
    characters = ""
    if include_lowercase:
        characters += string.ascii_lowercase
    if include_uppercase:
        characters += string.ascii_uppercase
    if include_numbers:
        characters += string.digits
    if include_symbols:
        characters += "!@#$%^&*()_+-=[]{}|;:,.<>?"
    
    # Ensure at least one character type is selected
    if not characters:
        characters = string.ascii_letters + string.digits
    
    # Generate password
    password = ''.join(secrets.choice(characters) for _ in range(length))
    
    return Response({
        'password': password,
        'length': length,
        'include_uppercase': include_uppercase,
        'include_lowercase': include_lowercase,
        'include_numbers': include_numbers,
        'include_symbols': include_symbols
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def search_passwords(request):
    """Search passwords by site name, username, or notes."""
    
    query = request.GET.get('q', '').strip()
    
    if not query:
        passwords = Password.objects.filter(user=request.user)
    else:
        passwords = Password.objects.filter(
            user=request.user
        ).filter(
            Q(site_name__icontains=query) |
            Q(username__icontains=query) |
            Q(notes__icontains=query)
        )
    
    serializer = PasswordListSerializer(passwords, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_password_detail(request, pk):
    """Get password detail with decrypted password."""
    
    try:
        password = Password.objects.get(id=pk, user=request.user)
        serializer = PasswordDetailSerializer(password)
        return Response(serializer.data)
    except Password.DoesNotExist:
        return Response(
            {'error': 'Password not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def copy_password(request, pk):
    """Copy password to clipboard (returns decrypted password)."""
    
    try:
        password = Password.objects.get(id=pk, user=request.user)
        decrypted_password = password.get_password()
        
        if decrypted_password is None:
            return Response(
                {'error': 'Password not found or corrupted. Please recreate this password entry.'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        return Response({
            'password': decrypted_password,
            'message': 'Password copied to clipboard'
        })
    except Password.DoesNotExist:
        return Response(
            {'error': 'Password not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def password_stats(request):
    """Get password statistics for the user."""
    
    total_passwords = Password.objects.filter(user=request.user).count()
    recent_passwords = Password.objects.filter(
        user=request.user,
        created_at__gte=timezone.now() - timezone.timedelta(days=7)
    ).count()
    
    # Get unique site names
    unique_sites = Password.objects.filter(user=request.user).values('site_name').distinct().count()
    
    return Response({
        'total_passwords': total_passwords,
        'recent_passwords': recent_passwords,
        'unique_sites': unique_sites
    })
