from django.urls import path
from . import views

app_name = 'passwords'

urlpatterns = [
    path('', views.PasswordListCreateView.as_view(), name='password-list-create'),
    path('<int:pk>/', views.PasswordDetailView.as_view(), name='password-detail'),
    path('generate/', views.generate_password, name='generate-password'),
    path('search/', views.search_passwords, name='search-passwords'),
    path('<int:pk>/detail/', views.get_password_detail, name='password-detail-view'),
    path('<int:pk>/copy/', views.copy_password, name='copy-password'),
    path('stats/', views.password_stats, name='password-stats'),
] 