import React from 'react';
import { useLoginFormStore } from '../zustand/useLoginFormStore';

function Footer({ name }) {
  const { userName, setUserName } = useLoginFormStore();

  //   const btnClickHandler = () => {
  //     setUserName('Aung Aung');
  //   }

  return (
    <div>
      This is header page {userName}
      <button>This is buttton</button>
    </div>
  );
}

export default Footer;
