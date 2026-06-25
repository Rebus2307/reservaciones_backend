package org.example.ejercicio08reservaciones.features.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

@Schema(description = "Datos para actualizar las fechas de una reservación")
public record UpdateReservacionDTO(
        @Schema(description = "Nueva fecha de entrada (check-in)", example = "2026-07-02")
        @NotNull(message = "La fecha de entrada es obligatoria")
        @FutureOrPresent(message = "La fecha de entrada debe ser presente o futura")
        LocalDate fechaEntrada,

        @Schema(description = "Nueva fecha de salida (check-out)", example = "2026-07-06")
        @NotNull(message = "La fecha de salida es obligatoria")
        LocalDate fechaSalida
) {
}
