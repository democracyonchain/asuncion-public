import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { gql, useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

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

const GET_RESULTADOS = gql`
  query GetResultados($provinciaId: ID, $cantonId: ID, $parroquiaId: ID) {
    resultados(provinciaId: $provinciaId, cantonId: $cantonId, parroquiaId: $parroquiaId) {
      candidato {
        id
        nombre
      }
      votos
    }
  }
`;

const ResultadosVotacion = () => {
  const [provinciaId, setProvinciaId] = useState('');
  const [cantonId, setCantonId] = useState('');
  const [parroquiaId, setParroquiaId] = useState('');
  const [resultados, setResultados] = useState([]);
  
  const { data: dataProvincias } = useQuery(GET_PROVINCIAS);
  const { data: dataCantones } = useQuery(GET_CANTONES, {
    variables: { provinciaId },
    skip: !provinciaId
  });
  const { data: dataParroquias } = useQuery(GET_PARROQUIAS, {
    variables: { cantonId },
    skip: !cantonId
  });
  const { data: dataResultados } = useQuery(GET_RESULTADOS, {
    variables: { provinciaId, cantonId, parroquiaId },
    skip: !provinciaId
  });

  useEffect(() => {
    if (dataResultados?.resultados) {
      setResultados(dataResultados.resultados);
    }
  }, [dataResultados]);

  const chartData = {
    labels: resultados.map(r => r.candidato.nombre),
    datasets: [
      {
        label: 'Votos',
        data: resultados.map(r => r.votos),
        backgroundColor: [
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 99, 132, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(255, 159, 64, 0.5)',
          'rgba(153, 102, 255, 0.5)'
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Resultados de Votación',
      },
    },
  };

  return (
    <div>
      <div className="card mb-4">
        <div className="card-header">
          <h2>Resultados por Jurisdicción</h2>
        </div>
        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-4">
              <label>Provincia:</label>
              <select 
                className="form-select" 
                value={provinciaId} 
                onChange={(e) => {
                  setProvinciaId(e.target.value);
                  setCantonId('');
                  setParroquiaId('');
                }}
              >
                <option value="">Seleccione provincia</option>
                {dataProvincias?.provincias.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label>Cantón:</label>
              <select 
                className="form-select" 
                value={cantonId} 
                onChange={(e) => {
                  setCantonId(e.target.value);
                  setParroquiaId('');
                }}
                disabled={!provinciaId}
              >
                <option value="">Seleccione cantón</option>
                {dataCantones?.cantones.map(c => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label>Parroquia:</label>
              <select 
                className="form-select" 
                value={parroquiaId} 
                onChange={(e) => setParroquiaId(e.target.value)}
                disabled={!cantonId}
              >
                <option value="">Seleccione parroquia</option>
                {dataParroquias?.parroquias.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
            </div>
          </div>
          
          {resultados.length > 0 && (
            <>
              <div className="chart-container">
                <Bar data={chartData} options={options} />
              </div>
              
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Candidato</th>
                      <th>Votos</th>
                      <th>Porcentaje</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resultados.map((resultado, index) => {
                      const total = resultados.reduce((sum, r) => sum + r.votos, 0);
                      const porcentaje = ((resultado.votos / total) * 100).toFixed(1);
                      return (
                        <tr key={index}>
                          <td>{resultado.candidato.nombre}</td>
                          <td>{resultado.votos.toLocaleString()}</td>
                          <td>{porcentaje}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="text-center">
        <Link to="/consultar-actas" className="btn btn-primary">Consultar Actas</Link>
      </div>
    </div>
  );
};

export default ResultadosVotacion;