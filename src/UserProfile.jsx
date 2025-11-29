import React from "react";
import "./UserProfile.css";

const UserProfile = () => {
  return (
    <div className="profile">
      <img src="https://via.placeholder.com/100" alt="Foto de perfil" />
      <div className="info">
        <h2>Ana Torres</h2>
        <p>Estudiante de Ingeniería</p>
        <button>Editar Perfil</button>
        <button>Cerrar Sesión</button>
      </div>
    </div>
  );
};

export default UserProfile;
