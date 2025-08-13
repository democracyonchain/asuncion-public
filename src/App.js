import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import ResultadosVotacion from './components/ResultadosVotacion';
import ConsultaActas from './components/ConsultaActas';
import DetalleActa from './components/DetalleActa';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

const client = new ApolloClient({
  uri: process.env.REACT_APP_GRAPHQL_ENDPOINT,
  cache: new InMemoryCache()
});

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <div className="container">
          <h1 className="text-center my-4">Sistema de Resultados Electorales</h1>
          <Routes>
            <Route path="/" element={<ResultadosVotacion />} />
            <Route path="/consultar-actas" element={<ConsultaActas />} />
            <Route path="/acta/:id" element={<DetalleActa />} />
          </Routes>
        </div>
      </Router>
    </ApolloProvider>
  );
}

export default App;