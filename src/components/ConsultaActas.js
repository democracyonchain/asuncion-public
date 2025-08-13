import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gql, useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';

const GET_PROVINCIAS = gql`
  query GetProvincias {
    provincias {
      id
      nombre
    }
  }
`;

const GET_CANTONES = gql`
  query GetCantones($provinciaId: ID!) {
    cantones(provinciaId: $provinciaId) {
      id
      nombre
    }
  }
`;

const GET_PARROQUIAS = gql`
  query GetParroquias($cantonId: ID!) {
    parroquias(cantonId: $cantonId) {
      id
      nombre
    }
  }
`;

const GET_ZONAS = gql`
  query GetZonas($parroquiaId: ID!) {
    zonas(parroquiaId: $parroquiaId) {
      id
      nombre
    }
  }
`;

const GET_JUNTAS = gql`
  query GetJuntas($provinciaId: ID, $cantonId: ID, $parroquiaId: ID, $zonaId: ID) {
    juntas(provinciaId: $provinciaId, cantonId: $cantonId, parroquiaId: $parroquiaId, zonaId: $zonaId) {
      id
      nombre
      ubicacion
    }
  }
`;

const ConsultaActas = () => {
  const [provinciaId, setProvinciaId] = useState('');
  const [cantonId, setCantonId] = useState('');
  const [parroquiaId, setParroquiaId] = useState('');
  const [zonaId, setZonaId] = useState('');
  const [juntas, setJuntas] = useState([]);
  const [searched, setSearched] = useState(false);
  
  const navigate = useNavigate();
  
  const { data: dataProvincias } = useQuery(GET_PROVINCIAS);
  const { data: dataCantones } = useQuery(GET_CANTONES, {
    variables: { provinciaId },
    skip: !provinciaId
  });
  const { data: dataParroquias } = useQuery(GET_PARROQUIAS, {
    variables: { cantonId },
    skip: !cantonId
  });
  const { data: dataZonas } = useQuery(GET_ZONAS, {
    variables: { parroquiaId },
    skip: !parroquiaId
  });
  const { data: dataJuntas, refetch } = useQuery(GET_JUNTAS, {
    variables: { provinciaId, cantonId, parroquiaId, zonaId },
    skip: true
  });

  const handleSearch = () => {
    refetch().then(result => {
      if (result.data?.juntas) {
        setJuntas(result.data.juntas);
        setSearched(true);
      }
    });
  };

  const verActa = (id) => {
    navigate(`/acta/${id}`);
  };

  return (
    <div>
      <div className="card mb-4">
        <div className="card-header">
          <h2>Consulta de Actas Electorales</h2>
        </div>
        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-3">
              <label>Provincia:</label>
              <select 
                className="form-select" 
                value={provinciaId} 
                onChange={(e) => {
                  setProvinciaId(e.target.value);
                  setCantonId('');
                  setParroquiaId('');
                  setZonaId('');
                }}
              >
                <option value="">Seleccione provincia</option>
                {dataProvincias?.provincias.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label>Cantón:</label>
              <select 
                className="form-select" 
                value={cantonId} 
                onChange={(e) => {
                  setCantonId(e.target.value);
                  setParroquiaId('');
                  setZonaId('');
                }}
                disabled={!provinciaId}
              >
                <option value="">Seleccione cantón</option>
                {dataCantones?.cantones.map(c => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label>Parroquia:</label>
              <select 
                className="form-select" 
                value={parroquiaId} 
                onChange={(e) => {
                  setParroquiaId(e.target.value);
                  setZonaId('');
                }}
                disabled={!cantonId}
              >
                <option value="">Seleccione parroquia</option>
                {dataParroquias?.parroquias.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label>Zona:</label>
              <select 
                className="form-select" 
                value={zonaId} 
                onChange={(e) => setZonaId(e.target.value)}
                disabled={!parroquiaId}
              >
                <option value="">Seleccione zona</option>
                {dataZonas?.zonas.map(z => (
                  <option key={z.id} value={z.id}>{z.nombre}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="text-center mb-3">
            <button className="btn btn-primary" onClick={handleSearch}>Buscar Juntas</button>
          </div>
          
          {searched && juntas.length > 0 && (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Ubicación</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {juntas.map(junta => (
                    <tr key={junta.id}>
                      <td>{junta.id}</td>
                      <td>{junta.nombre}</td>
                      <td>{junta.ubicacion}</td>
                      <td>
                        <button 
                          className="btn btn-sm btn-info" 
                          onClick={() => verActa(junta.id)}
                        >
                          Ver Acta
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {searched && juntas.length === 0 && (
            <div className="alert alert-info">
              No se encontraron juntas receptoras para los criterios seleccionados.
            </div>
          )}
        </div>
      </div>
      
      <div className="text-center">
        <Link to="/" className="btn btn-secondary">Volver a Resultados</Link>
      </div>
    </div>
  );
};

export default ConsultaActas;