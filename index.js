import * as chai from 'chai';
import chaiAsPromised from 'chai-as-promised';
import sinonChai from 'sinon-chai';
import dirtyChai from 'dirty-chai';

chai.use(chaiAsPromised);
chai.use(sinonChai);
chai.use(dirtyChai);

export const expect = chai.expect;
export const assert = chai.assert;
export const should = chai.should;
export const use = chai.use;

export default chai;
