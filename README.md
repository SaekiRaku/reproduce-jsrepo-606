# Reproduce jsrepo #606

## How to

```
npm install
npm run build:registry

┌   jsrepo  v2.4.5 
│
│   WARN  Skipped adding import `@/utils/add` from /path/to/reproduce-jsrepo-606/src/alias-utils/add.ts. Reason: Not a valid package name or path alias.
◇  Built /path/to/reproduce-jsrepo-606/src
│
◇  Completed checking manifest
│
◇  Copied registry files to `/path/to/reproduce-jsrepo-606/dist`
│
◇  Wrote output to `/path/to/reproduce-jsrepo-606/dist/jsrepo-manifest.json`
│
└  All done!
```