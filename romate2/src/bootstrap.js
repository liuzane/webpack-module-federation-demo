import _ from 'lodash';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

// function component() {
//   const element = document.createElement('div');
//   element.innerHTML = _.join(['Bootstrap', 'Remote2'], ' ');
//   return element;
// }

// document.body.appendChild(component());

const container = document.createElement('div');
container.id = 'romate1';
document.body.appendChild(container);

const root = createRoot(container);
root.render(createElement('div', null, _.join(['Bootstrap', 'Remote2'], ' ')));