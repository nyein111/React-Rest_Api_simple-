import React from 'react';
import { useLoginFormStore } from '../zustand/useLoginFormStore';

function Header() {
  const { userName, setUserName } = useLoginFormStore();

  return <div>This is header page {userName}</div>;
}

export default Header;
