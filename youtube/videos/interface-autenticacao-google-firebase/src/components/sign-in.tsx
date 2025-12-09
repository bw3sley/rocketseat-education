import { useForm } from "react-hook-form";
import { z } from "zod";
import { auth } from "../lib/auth";

const signInSchema = z.object({
    email: z.email("Digite um e-mail válido"),
    password: z.string().min(3, "A senha deve ter no mínimo 3 caracteres")
})

type SignInSchema = z.infer<typeof signInSchema>;

export function SignIn() {
    const { register, handleSubmit, formState } = useForm<SignInSchema>();
    
    function handleSignIn({ email, password }: SignInSchema) {
        auth.signIn.email({ 
            email, 
            password, 
            callbackURL: "http://localhost:5173" 
        }, {
            onError(context) {
                if (context.error.message) {
                    alert(context.error.message);
                }

                else {
                    alert("Erro desconhecido. Tente novamente mais tarde.");
                }
            }
        });
    }

    return (
        <form className="flex flex-col gap-4 p-8" action="" onSubmit={handleSubmit(handleSignIn)}>
            <h1 className="text-xl font-bold text-white">Login</h1>

            <input
                className="bg-zinc-900 rounded-lg px-4 py-1.5" 
                type="email" 
                placeholder="Digite seu e-mail" 
                id="" 
                {...register("email")} 
            />
            
            <input
                className="bg-zinc-900 rounded-lg px-4 py-1.5" 
                type="password" 
                placeholder="Digite sua senha" 
                id="" 
                {...register("password")} 
            />

            <button 
                type="submit" 
                disabled={formState.isSubmitting} 
                className="bg-teal-400 rounded-lg px-4 py-1.5 text-teal-950 font-semibold"
            >
                Entrar
            </button>
        </form>
    )
}