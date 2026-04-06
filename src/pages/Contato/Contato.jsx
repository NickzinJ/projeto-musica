import { useState } from 'react';
import styles from './Contato.module.css';

function Contato() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  function enviar(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');

    if (!nome || !email || !msg) {
      setErro('Preencha todos os campos!');
      return;
    }

    if (!email.includes('@')) {
      setErro('Email inválido!');
      return;
    }

    if (msg.length < 10) {
      setErro('Mensagem muito curta!');
      return;
    }
    setSucesso('Mensagem enviada com sucesso! 🎉');
    setNome('');
    setEmail('');
    setMsg('');
  }

  return (
    <div className={styles.container}>
      <h1>Contato 📩</h1>

      <form onSubmit={enviar}>
        <input
          placeholder="Nome"
          value={nome}                    
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}          
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Mensagem"
          value={msg}              
          onChange={(e) => setMsg(e.target.value)}
        />
        <button>Enviar</button>
      </form>

      {erro && <p className={styles.erro}>{erro}</p>}
      {sucesso && <p className={styles.sucesso}>{sucesso}</p>}
    </div>
  );
}

export default Contato;
