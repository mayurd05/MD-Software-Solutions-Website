#project ke under kai sari links hogi usko manage krta hai urls

"""
URL configuration for Amazon project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

# Urls => WebApp (WebPage) Urls Setup
# Syntax = path('End Point',views.functionName,name='Page name')

# Ex from . import view
# path('',views.home,name='Home Page')

# To setup url in the project, we have to create a blank urls.py file in webapp 
# Now we have copied the all code of file "urls.py" from main website "Amazon" to "urls.py" files of webapp.


from django.contrib import admin
from django.urls import path
from . import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path("", views.homepage,name=" Home page"),
    path('homepage',views.index,name="Main Page"),
    path('aboutus',views.aboutUs,name="About Us"),
    path('contactus',views.contactUs,name='Contact Us'),
    path('services', views.services, name="Services"),
    path('registration', views.registration, name='Registration'),
    path('square', views.square, name="Square Page"),
    path('output',views.output, name="Output Page"),
    path('add', views.add, name="Add page"),
    path('addoutput', views.addOutput, name="Add Output Page"),
    path('login',views.login, name="Login Page"),
    path('admindashboard',views.adminDashboard,name='Admin Dashboard Page'),
    path('add_emp', views.add_Emp, name="Add Employee Page"),
    path('empsuccess', views.add_emp_success, name="Emp Success"),
    path('empshow', views.admin_show_emp, name="Show Emp Page"),
    path('empsingle/<int:id>',views.admin_single_emp, name="Single Employee Info Page"),
    path('del_success/<int:id>', views.admin_del_emp,name="Delete Employee Page"),

]
