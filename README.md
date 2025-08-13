<div align="center">
  <a href="https://react.dev/" target="_blank">    
    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" width="190" alt="React Logo" />
  </a>
</div>
<div align="center"> 
  <a href="https://apollographql.com/" target="_blank">
    <img src="https://img.shields.io/badge/Apollo%20Client-3.x-3a86ff?logo=apollo-graphql&logoColor=white" alt="Apollo Client Badge">
  </a>
  <a href="https://graphql.org/" target="_blank">
    <img src="https://img.shields.io/badge/GraphQL-16.x-e10098?logo=graphql&logoColor=white" alt="GraphQL Badge">
  </a>
  <a href="https://www.chartjs.org/" target="_blank">
    <img src="https://img.shields.io/badge/Chart.js-4.x-f37726?logo=chartdotjs&logoColor=white" alt="Chart.js Badge">
  </a>
  <a href="https://getbootstrap.com/" target="_blank">
    <img src="https://img.shields.io/badge/Bootstrap-5.x-7952b3?logo=bootstrap&logoColor=white" alt="Bootstrap Badge">
  </a>
  <a href="https://ipfs.tech/" target="_blank">
    <img src="https://img.shields.io/badge/IPFS-API-blue?logo=ipfs&logoColor=white" alt="IPFS Badge">
  </a>
  <a href="https://blockfrost.io/" target="_blank">
    <img src="https://img.shields.io/badge/Blockfrost-API-lightgrey?logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAyNCIgaGVpZ2h0PSIxMDI0IiB2aWV3Qm94PSIwIDAgMTAyNCAxMDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIGZpbGw9IiMwMDAiLz48L3N2Zz4=&logoColor=white" alt="Blockfrost Badge">
  </a>
</div>

---

### English Version

# Public Web App – Blockchain Voting System (Results & Traceability)

**Owner**
- David Tacuri

### Summary
This React web application displays election results and allows users to view the **traceability** of each scrutiny record (*acta*) on Cardano. It integrates:
1. **Jurisdiction filters** (province, canton, parish) to aggregate results.
2. **Charts and tables** showing votes per candidate.
3. **Acta details** page with the **IPFS image** and per-candidate tallies.
4. **Blockchain traceability:** fetches transaction metadata from **Blockfrost** for each process step (scan, digitization, quality control).

### Key Features
- **Results by jurisdiction:** Select Province → Canton → Parish and see results.
- **Bar chart + table:** Visual and tabular summary of votes per candidate.
- **Acta viewer:** Left = IPFS image, Right = votes from the acta.
- **Traceability panel:** Lists Cardano tx hashes and retrieves on-chain **metadata** via Blockfrost (read-only, using `project_id` header).

### Tech Stack
- **React 19**, **React Router 7**
- **Apollo Client 3** + **GraphQL**
- **Chart.js 4** (via `react-chartjs-2`)
- **Bootstrap 5** (UI)
- **IPFS** (for storing acta images)
- **Blockfrost** (Cardano API for tx metadata, via `fetch`)

### Environment Variables
Create a `.env` file in the project root:

```bash
REACT_APP_GRAPHQL_ENDPOINT=http://localhost:3090/graphql
REACT_APP_BLOCKFROST_API_KEY=your_blockfrost_project_id
REACT_APP_IPFS_GATEWAY=https://ipfs.io/ipfs/
```

> `REACT_APP_BLOCKFROST_API_KEY` is required to fetch Cardano transaction metadata.
> `REACT_APP_IPFS_GATEWAY` can be replaced with your preferred gateway.

### Scripts
```bash
npm start     # Run dev server at http://localhost:3000
npm run build # Production build
npm test      # CRA test runner
```

### Project Structure (key parts)
```
src/
  components/
    ResultadosVotacion.jsx  # Jurisdiction filters + chart + table
    ConsultaActas.jsx       # Finder of juntas (tables with "Ver Acta" action)
    DetalleActa.jsx         # IPFS image + votes + traceability (Blockfrost metadata)
  App.jsx                   # Routes and layout
  index.jsx                 # React entry
```

### Security Note
- The frontend calls Blockfrost using `fetch` with the `project_id` header. No private keys or sensitive data are required on the client.
- For advanced queries or rate protection, proxy these calls via a backend.

---

### Spanish Version

# Web Pública – Sistema de Votación en Blockchain (Resultados y Trazabilidad)

**Responsable**
- David Tacuri

### Resumen
Aplicación web en React para **visualizar resultados electorales** y **trazabilidad** de actas en Cardano. Incluye:
1. **Filtros por jurisdicción** (provincia, cantón, parroquia).
2. **Gráficas y tablas** con votos por candidato.
3. **Detalle del acta** con imagen desde **IPFS**.
4. **Trazabilidad en blockchain:** consulta metadatos de transacciones en **Blockfrost** para cada paso (escaneo, digitación, control de calidad).

### Características Principales
- **Resultados por jurisdicción:** Selección jerárquica de Provincia → Cantón → Parroquia.
- **Gráfica de barras + tabla:** Resumen visual y tabular de votos por candidato.
- **Visor de acta:** Izquierda = imagen IPFS; Derecha = votos del acta.
- **Panel de trazabilidad:** Lista hashes de transacción y recupera **metadata** on-chain con Blockfrost.

### Tecnologías
- **React 19**, **React Router 7**
- **Apollo Client 3** + **GraphQL**
- **Chart.js 4** (`react-chartjs-2`)
- **Bootstrap 5**
- **IPFS**
- **Blockfrost** (API de Cardano para metadatos de tx, vía `fetch`)

### Variables de Entorno
Crea un archivo `.env` en la raíz:

```bash
REACT_APP_GRAPHQL_ENDPOINT=http://localhost:3090/graphql
REACT_APP_BLOCKFROST_API_KEY=tu_project_id_de_blockfrost
REACT_APP_IPFS_GATEWAY=https://ipfs.io/ipfs/
```

> `REACT_APP_BLOCKFROST_API_KEY` es necesario para consultar metadatos de transacciones.
> Puedes cambiar `REACT_APP_IPFS_GATEWAY` por tu gateway preferido.

### Comandos
```bash
npm start     # Servidor de desarrollo en http://localhost:3000
npm run build # Compilación para producción
npm test      # Pruebas (CRA)
```

### Estructura del Proyecto (partes clave)
```
src/
  components/
    ResultadosVotacion.jsx  # Filtros + gráfica + tabla
    ConsultaActas.jsx       # Búsqueda de juntas y botón "Ver Acta"
    DetalleActa.jsx         # Imagen IPFS + votos + trazabilidad (metadata Blockfrost)
  App.jsx                   # Rutas y layout
  index.jsx                 # Entrada de React
```

### Nota de Seguridad
- El front usa Blockfrost por `fetch` con header `project_id`; no se usan llaves privadas.
- Para usos avanzados o control de tasa, considera enrutar estas consultas por un backend.
