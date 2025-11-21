from django.db import models

class Producto(models.Model):
    numero_lote = models.CharField(max_length=50)
    nombre = models.CharField(max_length=100)
    cantidad = models.PositiveBigIntegerField()
    fecha_caducidad = models.DateField()
    tipo = models.CharField(
        max_length=50,
        choices=[
            ('Frutas', 'Frutas'),
            ('Verduras', 'Verduras'),
            ('Preelaborados', 'Preelaborados'),
            ('Frutos Secos', 'Frutos Secos'),
        ]
    )
    registro_compra = models.CharField(max_length=100)
    imagen = models.ImageField(upload_to='producto/', null=True, blank=True)

    def __str__(self):
        return f"{self.numero_lote} - {self.nombre}"
