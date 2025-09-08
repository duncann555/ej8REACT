import { useForm } from "react-hook-form";
import { Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";

const Formulario = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [enviado, setEnviado] = useState(false);

  const onSubmit = (data) => {
    console.log("Datos enviados:", data);
    setEnviado(true);
    reset();
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded shadow">
      {enviado && <Alert variant="success">Formulario enviado con éxito ✅</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ingresa tu nombre"
          {...register("nombre", { required: "El nombre es obligatorio",
            minLength: { 
              value: 2, message: "El nombre debe ser mayor a dos caracteres"
            },
            maxLength: { value: 50, message: "El nombre debe ser menor a 50 caracteres"}
           })}
          isInvalid={!!errors.nombre}
        />
        <Form.Control.Feedback type="invalid">
          {errors.nombre?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Apellido</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ingresa tu apellido"
          {...register("apellido", { required: "El apellido es obligatorio" })}
          isInvalid={!!errors.apellido}
        />
        <Form.Control.Feedback type="invalid">
          {errors.apellido?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>DNI</Form.Label>
        <Form.Control
          type="number"
          placeholder="Ingresa tu DNI"
          {...register("dni", {
            required: "El DNI es obligatorio",
            minLength: { value: 7, message: "El DNI debe tener al menos 7 dígitos" },
            maxLength: { value: 8, message: "El DNI no puede tener más de 8 dígitos" },
          })}
          isInvalid={!!errors.dni}
        />
        <Form.Control.Feedback type="invalid">
          {errors.dni?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="ejemplo@correo.com"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Formato de email inválido",
            },
          })}
          isInvalid={!!errors.email}
        />
        <Form.Control.Feedback type="invalid">
          {errors.email?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Button type="submit" variant="primary" className="w-100">
        Enviar formulario
      </Button>
    </Form>
  );
};

export default Formulario;
