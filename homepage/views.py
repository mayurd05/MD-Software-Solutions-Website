from django.shortcuts import render
from django.http import HttpResponse
from .models import employee

# The view is by default file which consists of different type of function to manage or called the web pages within template. folder in django framwork the view can manage request and response of website 
# Syntax = def FunctionName(request):
#               return render(request,'webpage name')
# render is a response

# Create your views here.

def index(request):
    return render(request,'index.html',{'name':'Krishna'})

def aboutUs(request):
    n='Ram'
    return render(request,'about.html',{'name':n})

def contactUs(request):
    return render(request,'contactus.html')

def services(request):
    return render(request, 'services.html')

def homepage(request):
    return render(request, 'homepage.html')

def registration(request):
    return render(request, 'registration.html')

# Values on Webpage 
# Variable Creation - We can create different type of variable in django framework by using a file view.py 
# Syntax => {'Variable Name': Value}

# Printing Value on webpage = {{VariableName}} Ex.{{name}}

#  GET & POST Method =>
#  GET => The get method is use to transform the control from one page to another page with the value using address bar
# POST => This method is use to transfer the data from one page to another in secure form Syntax => <form method="POST">  {% csrf_token %}  </form>

def square(request):
    return render(request, "square.html")

def output(request):
    no = int(request.GET['txtNumber']) # default value is string
    sqr=no*no
    return render(request, 'output.html',{'Sq':sqr})

# To read controls value
#  VaribaleName = request.GET['Control Name']

def add(request):
    return render(request, 'add.html')

def addOutput(request):
    n1 = int(request.POST['number1']) # default value is string 
    n2 = int(request.POST['number2']) # default value is string
    result = n1+n2
    return render(request, 'addOutput.html', {'Result':result})

def login(request):
    return render(request, 'login.html')

def adminDashboard(request):
    u=request.POST['txtUsername']
    p=request.POST['txtPass']

    if(u=='admin' and p=='super' ):
        return render(request, 'admin_dashboard.html')
    else:
        return render(request, 'invalid.html')
    
def add_Emp(request):
    return render(request, 'admin_add_emp.html')

def add_emp_success(request):
# Database => a). Insert in Database => 
# Step 1. => Read all fields from HTML in view
# Step 2. => Import Models from .models import ModelName
 if request.method=='POST':
    eid = request.POST['empid']
    nm = request.POST['txtname']
    mob = request.POST['emobile']
    em = request.POST['email']
    ad = request.POST['address']
    ct = request.POST['city']
    dsg = request.POST['desg']
    sal = int(request.POST['salary'])

# Step 3. => Create Model Object i.ObjectName = ModelName(request.POST)
#                                       x = employee(request.POST)
    x = employee(request.POST) #object accessing the table/model
    # Step 4. => Assign Values to database Column 
#               1. object.Column = value
    x.id = eid
    x.name = nm #name jo ki models ke inside me create kiya vo hai.
    x.mobile = mob
    x.email = em
    x.address = ad
    x.city = ct
    x.designation= dsg
    x.salary=sal

     # Step 5. Call Save() Function
    x.save()

    return render(request, 'add_emp_success.html')

# Show / Get Records from Database => 
# Step 1. => Read all record from table using object.all()
# Syntax ObjectName = ModelName.object.all()
# Ex. x = employee.object.all()                        
# Objects x⬅️Modal⬅️Database

# Step 2. => Transfer object to Dictionary Variable
# Syntax return render(request, 'Page Name', {'Dictionary':value})
# Ex. return render(request, 'admin_show_emp.html, {'Emplist':x})
# # Dictionary⬅️Objects x⬅️Modal⬅️Database

def admin_show_emp(request):
    x = employee.objects.all()

    return render(request, 'admin_show_emp.html',{'empList':x})

def admin_single_emp(request,id):
    x = employee.objects.get(id=id) #1st param is column, 2nd is data 
    return render(request, 'admin_single_emp.html',{'record':x})

# Transfer Value (id) from Hyperlink to View
# Step 1. => Attach value with Url (hyperlink)
# <a href="PageName/{{Variable.column}}">View</a>

# Step 2. => Pass Argument in View
#   def viewrecord(request,id):
#           return render(request, 'admin/viewrecord.html)

# Step 3. => Pass Argument in Url File
# Path('view_record/<ind:id>')

# Show and Get Single Record From Database =>
# Step 1. => Read Specific record from Table Using Object.get() 
# x.employee.objects.get(id=id)
# Step 2. => Transfer object list to Dictionary Variable
#       return render(request, 'Page Name',{'Dictionary':value})
# Step 3. => Access variable to get all records from library 
#                   {{n.name}}

def admin_del_emp(request,id):
    x = employee.objects.get(id=id)
    x.delete()
    return render(request, 'admin_del_emp_suc.html')

# Delete in Database
# I. Read specific record from table using object.get()
# Syntax => 1. ObjectName = ModelName.objects.get(id=id)
# x = employee.objects.get(id=id)

# 2. call delete() Function
#   x.delete()