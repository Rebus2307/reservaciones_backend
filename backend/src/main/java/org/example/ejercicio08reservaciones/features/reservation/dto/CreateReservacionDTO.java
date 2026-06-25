package org.example.ejercicio08reservaciones.features.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;

@Schema(description = "Datos requeridos para crear una nueva reservación")
public record CreateReservacionDTO(
        @Schema(description = "ID del usuario que reserva", example = "1")
        @NotNull(message = "El id del usuario es obligatorio")
        @Positive(message = "El id del usuario debe ser mayor a 0")
        Long idUsuario,

        @Schema(description = "ID del cuarto a reservar", example = "5")
        @NotNull(message = "El id del cuarto es obligatorio")
        @Positive(message = "El id del cuarto debe ser mayor a 0")
        Long idCuarto,

        @Schema(description = "Fecha de entrada (check-in), presente o futura", example = "2026-07-01")
        @NotNull(message = "La fecha de entrada es obligatoria")
        @FutureOrPresent(message = "La fecha de entrada debe ser presente o futura")
        LocalDate fechaEntrada,

        @Schema(description = "Fecha de salida (check-out)", example = "2026-07-05")
        @NotNull(message = "La fecha de salida es obligatoria")
        LocalDate fechaSalida
) {
}
