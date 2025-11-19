import React from 'react'
import { useState } from 'react';

const DarkToggle = ({darkMode}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  function toggleDarkMode() {
    setIsDarkMode(!isDarkMode);
  }

  darkMode = isDarkMode;

  return (
    <div className={`button-toggle ${!isDarkMode ? 'bg-gray-800' : 'bg-white'}`} onClick={toggleDarkMode}>
      {
        !isDarkMode ? <div className='off'></div> : <div className='on'></div>
      }
    </div>
  )
}

export default DarkToggle
