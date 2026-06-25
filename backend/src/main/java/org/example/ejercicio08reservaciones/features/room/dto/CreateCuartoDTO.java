package org.example.ejercicio08reservaciones.features.room.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/**
 * DTO UTILIZADO PARA LA CREACIÓN DE UN NUEVO CUARTO.
 * Incluye las validaciones para asegurar la integridad de los datos antes de persistirlos.
 */
@Schema(description = "Datos requeridos para registrar una nueva habitación")
public record CreateCuartoDTO(
        @Schema(description = "Tipo de la habitación", example = "Suite Presidencial")
        @NotBlank(message = "El tipo de cuarto es obligatorio")
        @Size(min = 4, max = 50, message = "El tipo debe estar entre 4 y 50 caracteres")
        String tipo,
        @Schema(description = "Número de la habitación (único)", example = "101")
        @NotNull(message = "El número es obligatorio")
        @Positive(message = "El número asignado al cuarto debe ser un valor positivo")
        Integer numero,
        @Schema(description = "Precio por noche", example = "1500.00")
        @NotNull(message = "El precio es obligatorio")
        @DecimalMin(value = "0.0", inclusive = false, message = "El precio debe ser mayor a 0")
        @Digits(integer = 8,
                fraction = 2,
                message = "El precio tiene un formato invalido (Máximo 8 enteros y 2 decimales")
        BigDecimal precio,
        @Schema(description = "Cantidad de camas", example = "2")
        @Min(value = 1, message = "El cuarto debe tener al menos 1 cama")
        int numeroCamas
) {
}
