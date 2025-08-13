import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gql, useQuery } from '@apollo/client';

// ===================== GraphQL =====================
const GET_ACTA = gql`
  query GetActa($id: ID!) {
    acta(id: $id) {
      id
      imagenIpfsHash
      votos {
        candidato {
          id
          nombre
        }
        cantidad
      }
    }
  }
`;

const GET_TRAZABILIDAD = gql`
  query GetTrazabilidad($actaId: ID!) {
    trazabilidad(actaId: $actaId) {
      paso
      hashTransaccion
      timestamp
    }
  }
`;

// ===================== Componente =====================
const DetalleActa = () => {
  const { id } = useParams();

  const [mostrarTrazabilidad, setMostrarTrazabilidad] = useState(false);
  const [jsonVisibles, setJsonVisibles] = useState({});
  const [transactionMetadata, setTransactionMetadata] = useState({});
  const [loadingMetadata, setLoadingMetadata] = useState(false);

  // Queries
  const { data: dataActa, loading: loadingActa } = useQuery(GET_ACTA, {
    variables: { id },
  });

  const {
    data: dataTrazabilidad,
    loading: loadingTrazabilidad,
  } = useQuery(GET_TRAZABILIDAD, {
    variables: { actaId: id },
    skip: !mostrarTrazabilidad, // Solo cuando el usuario pida ver trazabilidad
    fetchPolicy: 'cache-and-network',
  });

  const acta = dataActa?.acta;
  const trazabilidad = dataTrazabilidad?.trazabilidad || [];

  // ===================== Helpers =====================
  const ipfsGateway = useMemo(
    () => process.env.REACT_APP_IPFS_GATEWAY || 'https://ipfs.io/ipfs/',
    []
  );

  const imageUrl = useMemo(() => {
    if (!acta?.imagenIpfsHash) return '';
    return `${ipfsGateway}${acta.imagenIpfsHash}`;
  }, [acta, ipfsGateway]);

  const toggleJson = (hash) => {
    setJsonVisibles((prev) => ({
      ...prev,
      [hash]: !prev[hash],
    }));
  };

  const descargarImagen = () => {
    if (!acta?.imagenIpfsHash) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `acta_${acta.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ===================== Blockfrost (fetch) =====================
  useEffect(() => {
    let cancel = false;

    const fetchMetadata = async () => {
      if (!mostrarTrazabilidad || trazabilidad.length === 0) return;

      setLoadingMetadata(true);
      const apiKey = process.env.REACT_APP_BLOCKFROST_API_KEY;
      const base = 'https://cardano-mainnet.blockfrost.io/api/v0';
      const metadata = {};

      for (const paso of trazabilidad) {
        try {
          const res = await fetch(`${base}/txs/${paso.hashTransaccion}/metadata`, {
            headers: { 'project_id': apiKey },
          });

          if (res.ok) {
            const data = await res.json();
            metadata[paso.hashTransaccion] = data;
          } else {
            metadata[paso.hashTransaccion] = {
              error: `HTTP ${res.status} al recuperar metadatos`,
            };
          }
        } catch (err) {
          metadata[paso.hashTransaccion] = { error: 'No se pudo recuperar los metadatos' };
        }
      }

      if (!cancel) {
        setTransactionMetadata(metadata);
        setLoadingMetadata(false);
      }
    };

    fetchMetadata();
    return () => {
      cancel = true;
    };
  }, [mostrarTrazabilidad, trazabilidad]);

  // ===================== Render =====================
  return (
    <div>
      <div className="card mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2>Detalle de Acta Electoral</h2>
          <button
            className="btn btn-outline-primary"
            onClick={() => setMostrarTrazabilidad((v) => !v)}
          >
            {mostrarTrazabilidad ? 'Ocultar Trazabilidad' : 'Mirar Trazabilidad'}
          </button>
        </div>

        <div className="card-body">
          {loadingActa ? (
            <p>Cargando acta...</p>
          ) : acta ? (
            <div className="row">
              {/* Imagen */}
              <div className="col-md-6">
                <h4>Imagen del Acta</h4>
                <div className="text-center">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={`Acta ${acta.id}`}
                      className="img-fluid"
                      style={{ maxHeight: 600, objectFit: 'contain' }}
                    />
                  ) : (
                    <p>No hay imagen disponible.</p>
                  )}
                  <div className="mt-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={descargarImagen}>
                      <i className="bi bi-download" /> Descargar Imagen
                    </button>
                  </div>
                </div>
              </div>

              {/* Resultados */}
              <div className="col-md-6">
                <h4>Resultados de Votación</h4>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Candidato</th>
                      <th>Votos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {acta.votos.map((voto, index) => (
                      <tr key={index}>
                        <td>{voto.candidato.nombre}</td>
                        <td>{voto.cantidad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p>No se encontró el acta solicitada.</p>
          )}

          {/* Trazabilidad */}
          {mostrarTrazabilidad && (
            <div className="mt-4">
              <h4>Trazabilidad en Blockchain</h4>

              {loadingTrazabilidad ? (
                <p>Cargando trazabilidad...</p>
              ) : trazabilidad.length > 0 ? (
                trazabilidad.map((paso, index) => (
                  <div className="trazabilidad-item mb-3 p-3 border rounded" key={index}>
                    <strong>Paso {index + 1}: {paso.paso}</strong>
                    <p className="mb-1">Hash: <code>{paso.hashTransaccion}</code></p>
                    <p className="mb-2">Fecha: {new Date(paso.timestamp).toLocaleString()}</p>

                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => toggleJson(paso.hashTransaccion)}
                    >
                      {jsonVisibles[paso.hashTransaccion] ? 'Ocultar JSON' : 'Ver JSON'}
                    </button>

                    {jsonVisibles[paso.hashTransaccion] && (
                      <div className="json-container mt-2">
                        {loadingMetadata ? (
                          'Cargando metadatos...'
                        ) : (
                          <pre className="bg-light p-2 rounded" style={{ maxHeight: 300, overflow: 'auto' }}>
                            {JSON.stringify(transactionMetadata[paso.hashTransaccion] || {}, null, 2)}
                          </pre>
                        )}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p>No se encontró información de trazabilidad para este acta.</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="text-center">
        <Link to="/consultar-actas" className="btn btn-secondary">
          Volver a Consulta de Actas
        </Link>
      </div>
    </div>
  );
};

export default DetalleActa;
