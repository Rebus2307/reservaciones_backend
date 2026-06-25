package org.example.ejercicio08reservaciones.features.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;

@Schema(description = "Datos del usuario autenticado en la sesión actual")
public record UsuarioSesionDTO(
        @Schema(description = "Identificador único del usuario", example = "1")
        Long idUsuario,
        @Schema(description = "Nombre de usuario", example = "admin")
        String username,
        @Schema(description = "Correo electrónico del usuario", example = "admin@ejercicio08.com")
        String email,
        @Schema(description = "Indica si la cuenta está habilitada", example = "true")
        Boolean habilitado,
        @Schema(description = "Indica si la cuenta está bloqueada", example = "false")
        Boolean bloqueado,
        @Schema(description = "Roles asignados al usuario", example = "[\"ROLE_ADMIN\"]")
        List<String> roles
) {
}
