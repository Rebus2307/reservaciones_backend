package org.example.ejercicio08reservaciones.features.room.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Datos para actualizar la disponibilidad de una habitación")
public record UpdateDisponibilidad(
        @Schema(description = "Disponibilidad de la habitación (true = disponible, false = no disponible)", example = "true")
        @NotNull(message =
                "El status para la disponibilidad es obligatorio (está o no disponible(falso o verdadero))")
        Boolean disponible
) {
}
