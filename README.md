## Setting Up

Clone the repository

```
git clone git@git.quxtech.com:quxtech-ph/qux-admin-web.git

```

## Install Dependencies

Install all the needed dependencies from `package.json` file using `yarn`

```
yarn install
```

## Start React Service

Run your react app

```
yarn start

```

## Difference between components and containers in ReactJs Boilerplate

We use the container/component architecture. containers/ contains React components which are connected to the redux store. components/ contains dumb React components which depend on containers for data. Container components care about how things work, while components care about how things look.

For more info check out [container/component architecture](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0#.4rmjqneiw)

## Creating a new React Component

Run yarn generate commands. Component should use the Pascal Case naming convention

```
yarn generate component <ComponentName>
```

## Creating a new React Container

Run yarn generate commands. Containers should use the Pascal Case naming convention

```
yarn generate container <ContainerName>
```

## ReactJS boilerplate

For more in depth understanding of how this boilerplate works, visit [react-boilerplate](https://github.com/react-boilerplate/react-boilerplate)
