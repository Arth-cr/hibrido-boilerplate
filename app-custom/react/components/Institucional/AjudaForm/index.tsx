import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useCssHandles } from 'vtex.css-handles'

import { AjudaFormFields, AjudaMasterDataService } from './AjudaFormSaveData'

const HANDLES = [
  'AjudaForm_form',
  'AjudaForm_h2',
  'AjudaForm_p',
  'AjudaForm_container',
  'AjudaForm_label',
  'AjudaForm_input',
  'AjudaForm_button',
  'AjudaForm_textarea',
  'AjudaForm_formFeedback',
] as const

const newAjudaMasterData = yup.object().shape({
  nome: yup.string().required('Informe seu Nome'),
  email: yup.string().required('Informe seu E-mail'),
  comentario: yup.string().required(),
})

export const AjudaForm = () => {
  const { handles } = useCssHandles(HANDLES)

  const [valueChange, setValueChange] = useState(false)
  const [feedback, setFeedback] = useState('')

  const { register, handleSubmit, reset } = useForm<AjudaFormFields>({
    resolver: yupResolver(newAjudaMasterData),
    defaultValues: {
      nome: '',
      email: '',
      comentario: '',
    },
  })

  const handleMasterDataFormSubmit = async (data: AjudaFormFields) => {
    const saveUserAjuda = new AjudaMasterDataService()

    const newAjudaField = {
      nome: data.nome,
      email: data.email,
      comentario: data.comentario,
    }

    const dataSaved = await saveUserAjuda.postRequest(newAjudaField)

    if (dataSaved) {
      setFeedback('Menssagem enviada com sucesso!')
    } else {
      setFeedback('Ocorreu um erro. Tente novamente mais tarde')
    }

    await new Promise(r => setTimeout(r, 5000))

    reset()
  }

  return (
    <>
      <h2 className={handles.AjudaForm_h2}>Fale com a gente</h2>
      <p className={handles.AjudaForm_p}>Respondemos em até 48h úteis</p>
      <form
        className={handles.AjudaForm_form}
        onSubmit={handleSubmit(handleMasterDataFormSubmit)}
      >
        <div className={handles.AjudaForm_container}>
          <label className={handles.AjudaForm_label} htmlFor="nome">
            <input
              className={handles.AjudaForm_input}
              required
              placeholder="Nome"
              type="text"
              id="nome"
              {...register('nome')}
              onChange={() => {
                setValueChange(true)
              }}
            />
          </label>
          <label className={handles.AjudaForm_label} htmlFor="email">
            <input
              className={handles.AjudaForm_input}
              required
              placeholder="E-mail"
              type="email"
              id="email"
              {...register('email')}
              onChange={() => {
                setValueChange(true)
              }}
            />
          </label>
        </div>

        <label className={handles.AjudaForm_label} htmlFor="comentario">
          <textarea
            className={handles.AjudaForm_textarea}
            id="comentario"
            placeholder="Comentário"
            rows={5}
            cols={5}
            {...register('comentario')}
            onChange={() => {
              setValueChange(true)
            }}
          />
        </label>

        <button
          disabled={!valueChange}
          className={handles.AjudaForm_button}
          type="submit"
        >
          ENVIAR
        </button>
        <h1 className={handles.AjudaForm_formFeedback}>{feedback}</h1>
      </form>
    </>
  )
}
