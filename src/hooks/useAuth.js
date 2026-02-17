 
  import { useContext } from "react";
  import {AuthContext}from '../context/AuthContext'
  export function useAuth () {
    
    //  CONSUMING CONTEXT API

    const context = useContext(AuthContext);
    if (!context) {
      throw new Error ('useAuth must be use within Provider')
    }
    return context
  }