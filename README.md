# BrainPower · Mods para Claude Desktop

Mods para la pestaña **Code** de la app de escritorio de Claude. No es un proyecto oficial de Anthropic.

| Mod | Qué hace |
| --- | --- |
| [`limite-5h`](./limite-5h) | Muestra, en el pie de la caja de texto, el porcentaje usado del límite de 5 horas |

## Instalar

En la app de escritorio: botón **+** junto a la caja de texto → **Plugins** → **Add marketplace** con `gianantonel/BRAINPOWER-CLAUDE-DESKTOP-MODS` → **Add plugin**.

En una sesión de Claude Code en la terminal:

```
/plugin install limite-5h --marketplace gianantonel/BRAINPOWER-CLAUDE-DESKTOP-MODS
```

Desde la consola:

```
claude plugin install limite-5h --marketplace gianantonel/BRAINPOWER-CLAUDE-DESKTOP-MODS
```

Los mods necesitan una versión reciente de Claude Code (probado con la 2.1.355). Después de instalar, abrí una sesión nueva.

## Colores: modo oscuro y modo claro

Cada mod tiene la opción `theme`:

| Valor | Colores |
| --- | --- |
| `dark` (por defecto) | Borde y texto blancos sobre fondo oscuro |
| `light` | Los mismos colores, invertidos |

Se cambia desde `/config` en la terminal, o en `~/.claude/settings.json`, sumando esto a lo que ya tengas:

```json
{
  "pluginConfigs": {
    "limite-5h@brainpower-mods": {
      "options": { "theme": "light" }
    }
  }
}
```

El cambio se ve en las sesiones nuevas.

## Privacidad

`limite-5h` lee el porcentaje de uso que Claude Code ya tiene en la sesión y lo dibuja. No lee archivos ni credenciales y no envía datos a ningún lado.

## Licencia

[MIT](./LICENSE)
