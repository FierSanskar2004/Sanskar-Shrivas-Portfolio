import React from 'react';

export default function Msg() {
  let count=0
  function sello() {
    count++;
    document.getElementById('count').innerHTML = count + " clicks";
    console.log(`Button clicked ${count} times so far.`)
  }
  return (
    <button id='count' onClick={sello}>{count} Clicks</button>
  );
}
