from django.contrib import admin
from .models import employee

# Register your models here.

admin.site.register(employee)

# Django provides a default admin interface which can be used to perform create, read, update and delete operations on the models directly.

# Accessing Path => http://127.0.0.1:8000/admin

# Create User => 
# for crating any admin we have to execute a command in terminal => py manage.py cratesuperuser 

# Add created Table in Admin Panel => if we want to access our table by using admin panel then we have to register our model in admin.py file

# Syntax => admin.site.register(ModelName)
# Ex. from .models import employee 
# admin.site.register(employee)

# Database => a). Insert in Database => 
# Step 1. => Read all fields from HTML in view
# Step 2. => Import Models from .models import ModelName
# Step 3. => Create Model Object i.ObjectName = ModelName(request.POST)
#                                       x = employee(request.POST)
# Step 4. => Assign Values to database Column 
#               1. object.Column = value
# Step 5. => Call Save() Function

# Show / Get Records from Database => 
# Step 1. => Read all record from table using object.all()
# Syntax ObjectName = ModelName.object.all()
# Ex. x = employee.object.all()                        
# Objects x⬅️Modal⬅️Database

# Step 2. => Transfer object to Dictionary Variable
# Syntax return render(request, 'Page Name', {'Dictionary':value})
# Ex. return render(request, 'admin_show_emp.html, {'Emplist':x})
# # Dictionary⬅️Objects x⬅️Modal⬅️Database

# Step 3. => Use "for loop" to get all records from dictionary
# {% for n in emplist %}
# <td>{{n.id}}</td>
# <td>{{n.name}}</td>
#  {% endfor %}
# Webpage⬅️Loop⬅️Dictionary⬅️Objects x⬅️Modal⬅️Database