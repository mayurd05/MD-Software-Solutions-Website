from django.db import models

# Models =>
# Model is a collection of class.
# A django model is a built in feature that use to create a table and their columns. The django uses entity relationship technique to manage database operation. Its difficult to manage SQL statement in traditional way so django uses models to decreases the load of queries on databases. The django models simplify the task and organizing table structure. We can create these models in the form of class by using a file models.py 
# Syntax class ClassName(models.Model):
#       attributeName=models.FieldType(size)

# Create your models here.

class employee(models.Model):
    id = models.IntegerField(default=1,primary_key=True)
    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15)
    email = models.CharField(max_length=100)
    address = models.CharField(max_length=200)
    city = models.CharField(max_length=200)
    designation = models.CharField(max_length=200)
    salary = models.IntegerField()                                                                                                                                                                                                                                                                                                                                     