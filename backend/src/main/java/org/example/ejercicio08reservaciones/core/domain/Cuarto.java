package org.example.ejercicio08reservaciones.core.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name= "rooms")
@Schema(description = "Entidad que representa una habitación/cuarto del hotel")
public class Cuarto implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    @Schema(description = "Identificador único del cuarto", example = "1")
    private long id;
    @Column(name = "tipo", length = 50, nullable = false)
    @Schema(description = "Tipo de la habitación", example = "Suite Presidencial")
    private String tipo;
    @Column(name = "numero", nullable = false, unique = true)
    @Schema(description = "Número de la habitación (único)", example = "101")
    private int numero;
    @Column(name = "precio", nullable = false, scale = 2, precision = 10)
    @Schema(description = "Precio por noche", example = "1500.00")
    private BigDecimal precio;
    @Column(name = "numeroCamas", nullable = false)
    @Schema(description = "Cantidad de camas", example = "2")
    private int numeroCamas;
    @Column(name = "disponible", nullable = false)
    @Schema(description = "Indica si la habitación está disponible", example = "true")
    private Boolean disponible;
}
