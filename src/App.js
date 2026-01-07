import './App.css';
import { createContext } from 'react';
// import CompA from './CompA';
import CompC from './CompC';
import CompB from './CompB';
import CompA from './CompA';
import ErrorBoundary from './ErrorBoundary';
import MyApp from './MyApp';


const fname=createContext();
const lname=createContext();
function App() {
  return (
    <>
      {/* <CompA/>
      <fname.Provider value={'NIKUNJ'}>
        <lname.Provider value={'DAWARI'}>
          {/* <CompC/> 
          <CompB/>
        </lname.Provider> 
      </fname.Provider> */}

      {/* <ErrorBoundary>
        <MyApp/>
      </ErrorBoundary> */}

    </>
  );
}

export default App;
export {fname,lname};
