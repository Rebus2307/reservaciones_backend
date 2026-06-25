package org.example.ejercicio08reservaciones.features.room.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.math.BigDecimal;

/**
 * DTO QUE VA A REPRESENTAR LA INFORMACIÓN QUE SE MUESTRA AL RECUPERAR LA HABITACIÓN
 */
@Schema(description = "Representa la información de una habitación devuelta por la API")
public record CuartoDTO(
        @Schema(description = "Identificador único del cuarto", example = "1")
        long id,
        @Schema(description = "Tipo de la habitación", example = "Suite Presidencial")
        String tipo,
        @Schema(description = "Número de la habitación (único)", example = "101")
        int numero,
        @Schema(description = "Precio por noche", example = "1500.00")
        BigDecimal precio,
        @Schema(description = "Cantidad de camas", example = "2")
        int numeroCamas,
        @Schema(description = "Indica si la habitación está disponible", example = "true")
        Boolean disponible
) {
}
