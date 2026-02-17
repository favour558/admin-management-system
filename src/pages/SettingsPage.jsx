  import { useForm } from "react-hook-form";
 import {z} from 'zod'
 import { Navigate } from "react-router-dom";
 import { zodResolver } from "@hookform/resolvers/zod";
  import { useContext } from "react";
  import { AuthContext } from "../context/AuthContext";
  import { Link } from "react-router-dom";
   function SettingsPage () {

       // CONSUMING AUTHCONTEXT 
      const {user} = useContext (AuthContext);

   const schema = z.object ({
    username: z.string().min (3,'username must be atleast 3 characters'),
    email: z.string().email ('Email is required')
   });
    //    EXTRACTING REGISTER FROM USEFORM
      const {register,handleSubmit,formState: {errors}} = useForm ({
        resolver: zodResolver(schema),
        defaultValues: {
            username: user?.name || '',
            email: user?.email || '',
        }
      })
       
        
          function onSubmit (data) {
             console.log ('Data:',data)
          }


    return (
        <div className="h-full max-w-lg bg-green-100 m-auto flex flex-col p-3">
              <nav>
                <Link className="bg-gray-600 text-white w-fit rounded-md p-1" to={'/dashboard'}>Back to Dashboard</Link>
              </nav>
           <form className="flex flex-col p-2" onSubmit={handleSubmit(onSubmit)}>
            <label className="font-bold">UserName:</label>
            <input className="p-1 rounded-md text-lg" {...register('username')} type="text" placeholder="Enter username" />
             {errors.username && <p>{errors.username.message} </p>}
                 {/* EMAIL INPUT */}
                  <label className="font-bold">Email:</label>
            <input className="p-1 rounded-md text-normal" {...register('email')} type="text" placeholder="Enter email" />
             {errors.email && <p>{errors.email.message} </p>}

            <button className="w-full bg-green-500 text-white rounded-md m-2" type="submit">Submit</button>
           </form>
        </div>
    )
   }
   export default SettingsPage