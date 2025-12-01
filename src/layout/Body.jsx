import React from 'react';
import { useLoginFormStore } from '../zustand/useLoginFormStore';

function Body() {
 const { userName, setUserName } = useLoginFormStore();
 
   return <div>This is header page {userName}</div>;
}

export default Body;
