# AFT-Ouroboros — Sitio Comercial B2B (`https://aft-ouroboros.org`)

Sitio estático comercial y ancla legal para **Esteban Natanael Gonzalez** (Monotributo — Persona Humana, Cerrillos, Salta, República Argentina), enfocado en servicios B2B de automatización operativa con `n8n`, asistentes verticales de **WhatsApp Business Cloud API** e ingeniería de datos.

> **Separación de dominios:** El portal científico formal y estrictamente no comercial se aloja de forma independiente en [`https://research.aft-ouroboros.org`](https://research.aft-ouroboros.org).

## Estructura del repositorio

- `CNAME` — Dominio canónico (`aft-ouroboros.org`).
- `index.html` — Página principal B2B (Hero, Servicios, Metodología verificable 1.000 interacciones 0-FP, Arquitectura de referencia con SVG adaptable a tema, Seguridad Post-Cuántica y Gobernanza, Contacto funcional con consentimiento explícito y Footer legal Meta-verificable).
- `privacy.html` — Política de Privacidad (Meta Cloud API, Ley N.º 25.326 / AAIP, cero entrenamiento cruzado, TLS 1.3 Híbrido Post-Cuántico).
- `terms.html` — Términos y Condiciones de Servicio B2B (Política de Proveedores de IA de Meta, propiedad del cliente, jurisdicción Salta).
- `data-deletion.html` — Instrucciones de Eliminación de Datos de Usuario (`User Data Deletion URL` para Meta App Dashboard, plazo máximo 5 días hábiles).
- `assets/styles.css` — Sistema de diseño compartido (estética editorial minimalista + precisión funcional, paleta azul con modo claro/oscuro dinámico WCAG AA+).
- `assets/theme.js` — Cambio de tema sin dependencias externas (`prefers-color-scheme` + `localStorage`), navegación móvil accesible y validación del formulario de contacto con salida `mailto:` y copia al portapapeles.
- `robots.txt` — Habilitación explícita para `facebookexternalhit`, `meta-externalagent` y crawlers estándar.
- `sitemap.xml` — Mapa de rutas públicas indexables.

## Requisitos de infraestructura y cumplimiento

1. **HTTPS y Criptografía Post-Cuántica:** Servido tras Cloudflare con Hybrid Post-Quantum TLS 1.3 (`X25519MLKEM768` / NIST FIPS 203).
2. **Acceso de crawlers de Meta:** `https://aft-ouroboros.org/`, `/privacy.html`, `/terms.html` y `/data-deletion.html` deben devolver `HTTP 200` sin desafíos JS/CAPTCHA ante `facebookexternalhit` y `meta-externalagent`.
3. **Cero fuga de datos internos:** Ningún flujo privado, credencial ni dato personal de clientes forma parte de este repositorio estático.

## Desarrollo local

```bash
python3 -m http.server 8080
```

Abrir `http://localhost:8080/` en el navegador para verificar modo claro/oscuro y vistas desktop/móvil.
