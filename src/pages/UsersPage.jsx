   import { useState } from "react";
  import { useQuery } from "@tanstack/react-query";
   import { Link } from "react-router-dom";
   import Table from "../components/Table";
    function UsersPage () {
        //  DECLARING STATE FOR INPUT
        const [input,setInput] = useState ('');
        //   DECLARING ASYNC FUNCITON
     const fetchUser = async () => {
      const res = await fetch ('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) {
      throw new Error (`HTTPS Failed: Try again later ${res.status}`)
      }
      return res.json ();
     }
    const {data,error,isLoading} = useQuery ({
        queryKey: ['users'],
       queryFn: fetchUser
        // tutor i have not still get this queryFn and queryKey
    });
       const filteredUsers = data?.filter (user => user.name.toLowerCase ().includes(input.toLowerCase())) || [];
        //  HANDLING UI STATES
      if (isLoading) {
        return <p>Loading...</p>
      } else if (error) {
        return <div>Errors:{error.message}  </div>
      }
        return (
            <div>
               <input className="w-full border-2 border-green-600 rounded-md p-1 m-2" onChange={(e) => setInput(e.target.value)} type="text" value={input} placeholder="Search..." />
              <Table data = {filteredUsers} />
               
                <nav className="flex flex-col gap-2 p-2 md: flex-row">
                  <Link  className="bg-green-600 text-white w-fit rounded-md p-1" to={'/dashboard'}>Back to Dashboard</Link>
                   <Link className="bg-gray-600 text-white w-fit rounded-md p-1" to={'/settings'}>Go to setting</Link>
                </nav>
            </div>
           
        )
    }
    export default UsersPage