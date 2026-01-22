#asgi or wsgi ye dono file getwary manage krti hai 
#getway manage krna means aapka project server ke sath communicate krna 
#server or project ke bich me kar krta hai data transfer krna send karna receiver kran 


"""
WSGI config for Amazon project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Amazon.settings')

application = get_wsgi_application()
