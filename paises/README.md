# Países 7B

CRUD de países con Node.js, Express y MySQL. Incluye la tabla `provincias`, vinculada con una clave foránea a `paises`.

## 1. Base de datos MySQL

En Linux, abra MySQL con:

```bash
sudo mysql
```

En Windows, use MySQL Shell/Workbench o una terminal que tenga el cliente instalado:

```powershell
mysql -u root -p
```

Ejecute el script completo:

```sql
SOURCE database/schema.sql;
```

También puede ejecutarlo desde la terminal:

```bash
mysql -u root -p < database/schema.sql
```

El archivo crea la base `Paises_7B`, las tablas `paises` y `provincias`, los 20 países indicados y las 23 provincias argentinas más CABA. Se utiliza `pais_descripcion`; corrige el error tipográfico `pais_descrion` del enunciado para que el nombre sea consistente.

Comprobación:

```sql
USE Paises_7B;
SELECT COUNT(*) AS paises FROM paises;
SELECT COUNT(*) AS provincias_argentinas
FROM provincias pr JOIN paises pa ON pa.pais_id = pr.pais_id
WHERE pa.pais_descripcion = 'Argentina';
```

## 2. Configurar y ejecutar el CRUD

Requiere Node.js y npm.

```bash
cp .env.example .env
npm install
npm start
```

En PowerShell, para crear el archivo de configuración:

```powershell
Copy-Item .env.example .env
```

Edite `.env` con las credenciales reales de MySQL. Nunca lo suba al repositorio: está incluido en `.gitignore`.

Abra [http://localhost:3000](http://localhost:3000) en el navegador. La interfaz permite listar, crear, editar y eliminar países. La eliminación está protegida si el país tiene provincias asociadas.

## 3. Crear y publicar el repositorio

Desde la carpeta donde desea guardar el proyecto:

```bash
mkdir paises
cd paises
git clone https://github.com/TU_USUARIO/paises.git .
code .
```

En Visual Studio Code, use **File > Open Folder** y seleccione la carpeta `paises`. Verifique la cuenta de GitHub abierta desde el icono de cuentas antes de sincronizar.

Para publicar los cambios por terminal:

```bash
git add .
git commit -m "primera version"
git push -u origin main
```

## API

| Método | Ruta | Acción |
| --- | --- | --- |
| `GET` | `/api/paises` | Lista países. |
| `GET` | `/api/paises/:id` | Obtiene un país. |
| `POST` | `/api/paises` | Crea un país. |
| `PUT` | `/api/paises/:id` | Actualiza un país. |
| `DELETE` | `/api/paises/:id` | Elimina un país sin provincias asociadas. |
