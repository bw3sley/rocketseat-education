import { useForm } from "react-hook-form";
import { z } from "zod";
import { auth } from "../lib/auth";

const signUpSchema = z.object({
    name: z.string(),
    email: z.email("Digite um e-mail válido"),
    password: z.string().min(3, "A senha deve ter no mínimo 3 caracteres")
})

type SignUpSchema = z.infer<typeof signUpSchema>;

export function SignUp() {
    const { register, handleSubmit, formState } = useForm<SignUpSchema>();
    
    function handleSignUp({ name, email, password }: SignUpSchema) {
        auth.signUp.email({
            name,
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
        <form className="flex flex-col gap-4 p-8" action="" onSubmit={handleSubmit(handleSignUp)}>
            <h1 className="text-xl font-bold text-white">Cadastro</h1>

            <input
                className="bg-zinc-900 rounded-lg px-4 py-1.5" 
                type="text" 
                placeholder="Digite seu nome" 
                id="" 
                {...register("name")} 
            />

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