import React from 'react';
import { Redirect, Route, Switch } from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import SuccessPage from './pages/SuccessPage';

function App() {
  return (
    <Switch>
      <Route exact path="/" component={ProductsPage} />
      <Route exact path="/sucesso" component={SuccessPage} />
      <Redirect to="/" />
    </Switch>
  );
}

export default App;
