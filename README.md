# Forth: contexto compartido

Contexto del proyecto Forth (tutorías 1:1 en línea de química y física para alumnos de high school en EE. UU., con maestros de México), pensado para trabajar con Claude Code.

## Cómo usarlo
1. Clona el repo y abre Claude Code en la carpeta raíz. Claude lee `CLAUDE.md` en automático.
2. Empieza por `00-contexto/handoff-original.md` para el contexto completo.
3. Guarda cada documento en la carpeta que le toca (la lista está en `CLAUDE.md`).
4. Haz `git pull` antes de trabajar y `git push` al terminar.

## Reglas
- Nunca subas tokens, contraseñas ni archivos `.env`. El `.gitignore` bloquea los más comunes, pero revisa antes de hacer commit.
- Tu configuración personal de Claude va en `.claude/settings.local.json`, que no se sube.
- Las skills se instalan solo en este proyecto (`.claude/skills/`), nunca a nivel global.
- Idioma de trabajo: español. La landing y los materiales para clientes van en inglés.
