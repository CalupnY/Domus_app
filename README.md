# Domus - Tu Asistente Personal del Hogar

Aplicación móvil desarrollada con React Native y Expo para ayudarte a mantener tu hogar de manera fácil y eficiente.

## 📱 Características

- **Áreas del Hogar**: Organiza tareas por diferentes áreas (Cocina, Baño, Dormitorio, Sala, Áreas comunes, Exterior)
- **Tutoriales Detallados**: Guías paso a paso para cada tarea del hogar
- **Interfaz Intuitiva**: Navegación sencilla y diseño moderno
- **Multiplataforma**: Compatible con Android e iOS

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- Expo Go app instalada en tu dispositivo móvil (Android/iOS)

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/CalupnY/Domus.git
cd Domus
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm start
```

4. Escanea el código QR con la app Expo Go:
   - **Android**: Escanea directamente con la app Expo Go
   - **iOS**: Escanea con la cámara nativa del iPhone

## 📦 Build para Producción

### Android (Play Store)

1. Instala EAS CLI:
```bash
npm install -g eas-cli
```

2. Configura tu cuenta de Expo:
```bash
eas login
```

3. Configura el proyecto:
```bash
eas build:configure
```

4. Crea el build de producción:
```bash
eas build --platform android --profile production
```

5. Sube el archivo AAB generado a Google Play Console

### iOS (App Store)

```bash
eas build --platform ios --profile production
```

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil
- **Expo** - Plataforma para desarrollo y deployment
- **React Navigation** - Navegación entre pantallas
- **JavaScript** - Lenguaje de programación

## 📂 Estructura del Proyecto

```
domus/
├── App.js                 # Componente principal con navegación
├── app.json              # Configuración de Expo
├── package.json          # Dependencias del proyecto
├── assets/               # Recursos (imágenes, iconos)
│   └── domus_logo.png
├── components/           # Componentes reutilizables
│   └── AreaCard.js
└── screens/              # Pantallas de la aplicación
    ├── HomePage.js
    └── AreaPage.js
```

## 🎨 Paleta de Colores

- **Primario**: `#2c3e50` (Azul oscuro)
- **Secundario**: `#3498db` (Azul claro)
- **Fondo**: `#f5f5f5` (Gris claro)
- **Texto**: `#34495e` (Gris oscuro)
- **Éxito**: `#27ae60` (Verde)

## 📝 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run android` - Ejecuta en emulador/dispositivo Android
- `npm run ios` - Ejecuta en simulador/dispositivo iOS
- `npm run web` - Ejecuta versión web

## 🔧 Configuración Adicional

### Modificar el Package Name (Android)

Edita `app.json` y actualiza:
```json
{
  "expo": {
    "android": {
      "package": "com.tudominio.domus"
    }
  }
}
```

### Modificar el Bundle Identifier (iOS)

```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.tudominio.domus"
    }
  }
}
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👨‍💻 Autor

- **CalupnY** - [GitHub](https://github.com/CalupnY)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, abre un issue en el repositorio de GitHub.

---

Hecho con ❤️ por CalupnY
