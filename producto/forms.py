from django import forms
from .models import Producto

class ProductoForm(forms.ModelForm):
    class Meta:
        model = Producto
        fields = [
            'numero_lote', 
            'nombre',
            'cantidad',
            'fecha_caducidad',
            'tipo',
            'registro_compra',
            'imagen',
        ]

