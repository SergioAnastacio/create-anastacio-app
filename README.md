# create-anastacio-app

CLI para crear proyectos Anastacio desde templates iniciales.

## Uso

```bash
npx create-anastacio-app my-app
```

El asistente interactivo te permite elegir un template y luego prepara el proyecto base.

## Templates actuales

- `anastacio-vanilla`
- `anastacio-react`

## Desarrollo

```bash
npm install
npm run lint
npm run format:check
```

## Publicación

El repositorio incluye:

- `ci.yml` para validación
- `release-npm.yml` para publicar por tag `v*` o por `workflow_dispatch`

## Enlaces

- Repositorio: https://github.com/SergioAnastacio/create-anastacio-app
- Paquete npm: https://www.npmjs.com/package/create-anastacio-app
