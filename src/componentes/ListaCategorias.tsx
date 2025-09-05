import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function ListaCategorias() {
    const [brands,setBrands] = useState([])
                
    useEffect(() => {
        //definir funcion para teener marcas desde el backend//
    async function traerMarcas() {

         //traer response desde backend //
         const response = await axios.get ("http://localhost:3010/cars")
        setBrands(response.data)
    }

      traerMarcas()    
    }, [])


    

    return (
        <>
        <h1>ListaCategorias</h1>
        <table>
      <thead> 
        <tr>
          <th>id</th>
          <th>name</th>
           </tr>
      </thead>
      <tbody> 
        { brands.map((b:any) => (
            <tr>
            <td>{b._id}</td>
            <td>{b. _model}</td>
</tr>
        ))}

      </tbody>
    </table>
    </>


        
        
    )
}