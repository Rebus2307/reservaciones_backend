package org.example.ejercicio08reservaciones.features.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Datos para actualizar el estado de una reservación")
public record UpdateEstadoReservacionDTO(
        @Schema(description = "Nuevo estado de la reservación", example = "CANCELADA")
        @NotBlank(message = "El estado es obligatorio")
        String estado
) {
}
