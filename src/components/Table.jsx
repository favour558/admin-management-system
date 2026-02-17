

 function Table ({data}) {


     return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Name:</th>
                        <th>Email:</th>
                        <th>Phone:</th>
                        <th>Actions:</th>
                    </tr>
                </thead>
                  <tbody>
                          {data.map (user => (
                       <tr key={user.id}>
                           <td>{user.name} </td>
                          <td>{user.email} </td>
                          <td>{user.phone} </td>
                          <td><button className="p-2 bg-blue-600 rounded-md text-white">Add</button> </td>
                        </tr>
                         ))}
                        
                  </tbody>
            </table>
              {data.length === 0 && <p className="text-red-400 text-sm">No users found</p>}
        </div>
     )
 }
 export default Table