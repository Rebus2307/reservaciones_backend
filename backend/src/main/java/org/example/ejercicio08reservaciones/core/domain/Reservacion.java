package org.example.ejercicio08reservaciones.core.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "reservaciones")
@Schema(description = "Entidad que representa una reservación de una habitación por parte de un usuario")
public class Reservacion implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_reservacion", nullable = false)
    @Schema(description = "Identificador único de la reservación", example = "1")
    private Long idReservacion;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_usuario", nullable = false)
    @Schema(description = "Usuario que realizó la reservación")
    private Usuario usuario;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_cuarto", nullable = false)
    @Schema(description = "Cuarto reservado")
    private Cuarto cuarto;

    @Column(name = "fecha_entrada", nullable = false)
    @Schema(description = "Fecha de entrada (check-in)", example = "2026-07-01")
    private LocalDate fechaEntrada;

    @Column(name = "fecha_salida", nullable = false)
    @Schema(description = "Fecha de salida (check-out)", example = "2026-07-05")
    private LocalDate fechaSalida;

    @Column(name = "estado", nullable = false, length = 20)
    @Schema(description = "Estado actual de la reservación", example = "ACTIVA")
    private String estado;

    @Column(name = "fecha_creacion", nullable = false)
    @Schema(description = "Fecha y hora de creación de la reservación", example = "2026-06-24T10:30:00")
    private LocalDateTime fechaCreacion;
}
