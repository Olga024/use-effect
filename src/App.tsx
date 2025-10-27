import './App.css';
import { List } from './List';
import { Details } from './Details';
import { useCallback, useState } from 'react';

function App() {
  const [elID, setElID] = useState<number | null>(null);

  const onItemSelect = useCallback((id: number) => {
    if (id !== elID) {
      setElID(id);
    }
  }, [setElID]);

  return (
    <div className="flex flex-row App">
      <div className='basis-64 pr-4'><List onItemSelect={onItemSelect} /></div>
      <div className='basis-64'>{elID && <Details id={elID} />}</div>
    </div>
  );
}

export default App;
