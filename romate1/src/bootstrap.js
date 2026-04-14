import _ from 'lodash';
import { createElement } from 'react';
import ReactDOM from 'react-dom';

// function component() {
//   const element = document.createElement('div');
//   element.innerHTML = _.join(['Bootstrap', 'Remote1'], ' ');
//   return element;
// }

// document.body.appendChild(component());

const container = document.createElement('div');
container.id = 'romate1';
document.body.appendChild(container);

// const root = createRoot(document.getElementById('romate1'));
// root.render();
ReactDOM.render(
  createElement('div', null, _.join(['Bootstrap', 'Remote1'], ' ')),
  container
);