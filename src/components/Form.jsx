import { useForm } from "../hooks/useForm";

function Formulario() {

    const { values, handleChange, handleSubmit, status } = useForm({
    name: "",
    mail: "",
    message: "",
  });

return(
    <form onSubmit={handleSubmit} >
                <label htmlFor="name">Nombre</label>
                <input type="text" name="name" value={values.name} onChange={handleChange} required />

                <label htmlFor="mail">Mail</label>
                <input type="email" name="mail" value={values.mail} onChange={handleChange} required />

                <label htmlFor="message">Mensaje</label>
                <textarea type="text" name="message" value={values.message} onChange={handleChange} required ></textarea>
                <div>
                    <button className="button-2 enviar">
                      {status === 'loading' ? 'Enviando...' : 'Enviar'}
                    </button>
                </div>
                {status === 'success' && <p className="msg-exito">¡Mensaje enviado!</p>}
                {status === 'error' && <p className="msg-error">Hubo un error, intenta de nuevo.</p>}
            </form>
)
}

export default Formulario