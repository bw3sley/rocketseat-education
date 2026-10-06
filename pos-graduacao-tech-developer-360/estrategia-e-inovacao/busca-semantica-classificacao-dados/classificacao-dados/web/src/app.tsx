import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { classifyImage } from './http/classify-image'

const classifyImageSchema = z.object({
  method: z.enum(['knn', 'llm'], {
    message: 'Choose a classification method.',
  }),
  imageUrl: z.url({
    message: 'Enter a valid http or https image URL.',
  }),
})

type ClassifyImageForm = z.infer<typeof classifyImageSchema>

export function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClassifyImageForm>({
    resolver: zodResolver(classifyImageSchema),
  })

  const classification = useMutation({ mutationFn: classifyImage })

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-12 text-slate-100">
      <div className="w-full max-w-xl">
        <p className="mb-3 text-sm font-semibold tracking-wide text-violet-300">Image classifier</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Cat or dog?</h1>
        <p className="mt-4 text-slate-400">
          Paste a public image URL to find out how it is classified.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit((values) => classification.mutate(values))} noValidate>
          <div>
            <label htmlFor="method" className="mb-2 block text-sm font-medium text-slate-200">
              Classification method
            </label>
            <select
              id="method"
              defaultValue=""
              aria-invalid={Boolean(errors.method)}
              aria-describedby={errors.method ? 'method-error' : undefined}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
              {...register('method')}
            >
              <option value="" disabled>Choose a method</option>
              <option value="knn">KNN</option>
              <option value="llm">LLM</option>
            </select>
            {errors.method && (
              <p id="method-error" role="alert" className="mt-2 text-sm text-rose-300">
                {errors.method.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="image-url" className="mb-2 block text-sm font-medium text-slate-200">
              Image URL
            </label>
            <input
              id="image-url"
              type="url"
              placeholder="https://example.com/image.jpg"
              aria-invalid={Boolean(errors.imageUrl)}
              aria-describedby={errors.imageUrl ? 'image-url-error' : undefined}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
              {...register('imageUrl')}
            />
            {errors.imageUrl && (
              <p id="image-url-error" role="alert" className="mt-2 text-sm text-rose-300">
                {errors.imageUrl.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={classification.isPending}
            className="w-full rounded-xl bg-violet-400 px-4 py-3 font-semibold text-slate-950 transition-colors hover:bg-violet-300 disabled:cursor-wait disabled:opacity-60"
          >
            {classification.isPending ? 'Classifying...' : 'Classify image'}
          </button>
        </form>

        {classification.isError && (
          <p role="alert" className="mt-6 rounded-xl border border-rose-800 bg-rose-950/40 p-4 text-sm text-rose-200">
            {classification.error.message}
          </p>
        )}

        {classification.isSuccess && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <img
              src={classification.variables.imageUrl}
              alt="Image submitted for classification"
              className="max-h-80 w-full bg-slate-800 object-contain"
            />
            <div className="p-5">
              <p className="text-sm text-slate-400">Classification</p>
              <p className="mt-1 text-2xl font-semibold capitalize">{classification.data.classification}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
