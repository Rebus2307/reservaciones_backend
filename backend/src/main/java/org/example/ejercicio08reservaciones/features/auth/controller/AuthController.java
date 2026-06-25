package org.example.ejercicio08reservaciones.features.auth.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.example.ejercicio08reservaciones.features.auth.dto.UsuarioSesionDTO;
import org.example.ejercicio08reservaciones.features.auth.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@SecurityRequirement(name = "basicAuth")
@Tag(name = "Auth", description = "Operaciones de autenticación y sesión de usuarios")
public class AuthController {

    private final AuthService authService;

    @Operation(
            summary = "Obtener el usuario autenticado",
            description = "Devuelve los datos del usuario actualmente autenticado (username, email, estado y roles). " +
                    "Requiere autenticación mediante HTTP Basic."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Datos del usuario autenticado obtenidos correctamente",
                    content = @Content(schema = @Schema(implementation = UsuarioSesionDTO.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado / credenciales inválidas", content = @Content)
    })
    @GetMapping("/me")
    public ResponseEntity<UsuarioSesionDTO> me(Authentication authentication) {
        return ResponseEntity.ok(authService.obtenerUsuarioAutenticado(authentication.getName()));
    }
}
