import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import InputMask from 'react-input-mask';
import './App.css';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState(null);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    setFormData(data);
    setShowSuccess(true);
    reset();
    
    // Esconder a mensagem após 5 segundos
    setTimeout(() => {
      setShowSuccess(false);
      setFormData(null);
    }, 5000);
  };

  if (showSuccess) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>Cadastro realizado com sucesso!</h2>
          <p>Seus dados foram registrados no sistema.</p>
          <div className="user-data">
            <h3>Dados cadastrados:</h3>
            <p><strong>Nome:</strong> {formData.nome}</p>
            <p><strong>E-mail:</strong> {formData.email}</p>
            <p><strong>Telefone:</strong> {formData.telefone}</p>
          </div>
          <button 
            className="back-button"
            onClick={() => {
              setShowSuccess(false);
              setFormData(null);
            }}
          >
            Voltar ao formulário
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="form-container">
        <div className="form-header">
          <h1>Cadastro de Usuário</h1>
          <p>Preencha os dados abaixo para criar sua conta</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <div className="form-group">
            <label htmlFor="nome">Nome completo *</label>
            <input
              id="nome"
              type="text"
              {...register("nome", {
                required: "Nome é obrigatório",
                minLength: {
                  value: 3,
                  message: "Nome deve ter pelo menos 3 caracteres"
                }
              })}
              className={errors.nome ? "error" : ""}
              placeholder="Digite seu nome completo"
            />
            {errors.nome && <span className="error-message">{errors.nome.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail *</label>
            <input
              id="email"
              type="email"
              {...register("email", {
                required: "E-mail é obrigatório",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "E-mail inválido"
                }
              })}
              className={errors.email ? "error" : ""}
              placeholder="Digite seu e-mail"
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="telefone">Telefone *</label>
            <InputMask
              mask="(99) 99999-9999"
              {...register("telefone", {
                required: "Telefone é obrigatório",
                validate: (value) => {
                  const cleanValue = value.replace(/\D/g, '');
                  return cleanValue.length === 11 || "Telefone deve ter 11 dígitos";
                }
              })}
              className={errors.telefone ? "error" : ""}
              placeholder="(00) 00000-0000"
            />
            {errors.telefone && <span className="error-message">{errors.telefone.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha *</label>
            <input
              id="password"
              type="password"
              {...register("password", {
                required: "Senha é obrigatória",
                minLength: {
                  value: 6,
                  message: "Senha deve ter pelo menos 6 caracteres"
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message: "Senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número"
                }
              })}
              className={errors.password ? "error" : ""}
              placeholder="Digite sua senha"
            />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar senha *</label>
            <input
              id="confirmPassword"
              type="password"
              {...register("confirmPassword", {
                required: "Confirmação de senha é obrigatória",
                validate: (value) => value === password || "Senhas não coincidem"
              })}
              className={errors.confirmPassword ? "error" : ""}
              placeholder="Confirme sua senha"
            />
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}
          </div>

          <button type="submit" className="submit-button">
            Criar conta
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
