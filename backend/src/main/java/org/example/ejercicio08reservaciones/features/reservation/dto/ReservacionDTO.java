package org.example.ejercicio08reservaciones.features.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Schema(description = "Representa la información de una reservación devuelta por la API")
public record ReservacionDTO(
        @Schema(description = "Identificador único de la reservación", example = "1")
        Long idReservacion,
        @Schema(description = "ID del usuario que realizó la reservación", example = "1")
        Long idUsuario,
        @Schema(description = "ID del cuarto reservado", example = "5")
        Long idCuarto,
        @Schema(description = "Fecha de entrada (check-in)", example = "2026-07-01")
        LocalDate fechaEntrada,
        @Schema(description = "Fecha de salida (check-out)", example = "2026-07-05")
        LocalDate fechaSalida,
        @Schema(description = "Estado actual de la reservación", example = "ACTIVA")
        String estado,
        @Schema(description = "Fecha y hora de creación de la reservación", example = "2026-06-24T10:30:00")
        LocalDateTime fechaCreacion
) {
}
