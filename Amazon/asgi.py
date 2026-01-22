#asgi or wsgi ye dono file getwary manage krti hai 
#getway manage krna means aapka project server ke sath communicate krna 
#server or project ke bich me kar krta hai data transfer krna send karna receiver kran 

"""
ASGI config for Amazon project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Amazon.settings')

application = get_asgi_application()
