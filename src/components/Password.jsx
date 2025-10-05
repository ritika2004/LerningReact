import React,{useState,useInsertionEffect, useEffect} from 'react';
import './Password.css';
function Password(){
    const[Password,setPassword]=useState("hello");
    const[length,setLength]=useState(5);
    const[number,setNumber]=useState(false);
    const[character,setCharacter]=useState(false);

    const generatePassword=()=>{
        
        let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let numbers="0123456789";
        let specialChars="!@#$%^&*()_+~`|}{[]:;?><,./-=";
        if (number) chars+=numbers;
        if(character) chars+=specialChars;  
        let password="";
        for(let i=0;i<length;i++){
            password+=chars[Math.floor(Math.random()*chars.length)];
            
        }
        setPassword(password);
    
    }
    useEffect(()=>{generatePassword();},[length,number,character]);
    return(
        <>
        <div class="generator"> 
        <h1>Password is:{Password}</h1>
        <div ><input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}/>
        <label>Length is:({length})</label>
        <input type="checkbox" defaultChecked={number} onChange={()=>setNumber(!number)}></input>
        <label>Number</label>
        <input type="checkbox" defaultChecked={character} onChange={()=>setCharacter(!character)}></input>
        <label>SpecialCharacter</label>
        </div>
        </div>
        </>
    );
}

export default Password;