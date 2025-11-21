from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.contrib.auth.decorators import login_required

@login_required
def index(req):
    return render(req, "index.html")

def login_view(req):
    if req.method == "POST":
        correo = req.POST.get("correo")
        password = req.POST.get("password")

        usuario = authenticate(req, username=correo, password=password)

        if usuario is not None:
            login(req, usuario)
            return redirect("index")
        else:
            messages.error(req, "Correo o Password incorrectos")

    return render(req, "auth/login.html")

def logout_view(req):
    logout(req)
    return redirect("login")
