import React from 'react';
import { HashRouter } from 'react-router-dom';
import { store } from './store';

import { Provider } from 'react-redux';

import AppContent from './AppContent'

import './App.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <HashRouter>
        <AppContent/>
      </HashRouter>
    </Provider>
  );
};

export default App;
