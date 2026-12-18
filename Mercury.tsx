import React from 'react';
export default function Mercury({checked,onChange,label}:{checked:boolean,onChange:(v:boolean)=>void,label:string}){return <button type="button" className={'mercury '+(checked?'on':'')} role="switch" aria-checked={checked} aria-label={label} onClick={()=>onChange(!checked)}><span className="mercury-glow"/><span className="mercury-ball" key={String(checked)}/></button>}
