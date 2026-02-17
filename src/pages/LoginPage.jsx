
 import { useForm } from "react-hook-form";
 import {z} from 'zod'
 import { Navigate } from "react-router-dom";
 import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../hooks/useAuth";

 function LoginPage () {

        // CONSUMING DATA FORM USEAUTH
     const {login,logout,user} = useAuth ();
    //   STORING FORM DATA IN SCHEMA
   const schema = z.object ({
    name: z.string ().min (3,'Name must be atleast 3 characters'),
    email: z.string().email ('email is required'),
    password: z.string ().min (6,'password must be atleast 6 letters')
   });
    const {register,handleSubmit,formState: {errors}} = useForm ({
        resolver: zodResolver (schema)
    });
        //   LOGIN FUNCTION
        function onLogin (data) {
            login (data)
        }

        //    CONDITIONAL REDIRECT
         if (user) {
            return <Navigate to={'/dashboard'} replace />
         }
    return (
        <div className="h-full bg-gray-200 p-6">
         <form className="bg-white p-4 rounded-lg max-w-2xl flex flex-col justify-center g-2 m-auto" onSubmit={handleSubmit(onLogin)}>
             <label className="font-bold">Name:</label>
            <input className="rounded-md p-1 w-full border-2 border-green-200" {...register ('name')} type="text" placeholder="Enter your name" />
             {errors.name && <p className="text-red-500">{errors.name.message} </p>}

               {/* EMAIL INPUT */}
              <label className="font-bold">Email:</label>
            <input className="rounded-md p-1 w-full border-2 border-green-200"  {...register ('email')} type="email" placeholder="Enter your email" />
             {errors.email && <p>{errors.email.message} </p>}
                   
                   {/* PASSWORD INPUT */}
               <label className="font-bold">Password:</label>
            <input className="rounded-md p-1 w-full border-2 border-green-200" {...register ('password')} type="password" placeholder="Enter your password" />
             {errors.password && <p>{errors.password.message} </p>}
             <button className="w-full bg-green-500 text-white rounded-md m-2" type="submit">Login</button>
         </form>



        </div>
    )
 }
 export default LoginPage