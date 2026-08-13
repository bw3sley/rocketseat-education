import { Customer } from './models/concrete-observer.js';
import { Store } from './models/concrete-subject.js';

const store = new Store();
const customerA = new Customer('Carlos');
const customerB = new Customer('Ana');
const customerC = new Customer('Beto');

store.add(customerA);
store.add(customerB);
store.add(customerC);

store.remove(customerA);

store.receiveNewProduct();
