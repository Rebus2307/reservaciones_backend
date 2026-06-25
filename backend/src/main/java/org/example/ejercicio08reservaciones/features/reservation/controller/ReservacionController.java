package org.example.ejercicio08reservaciones.features.reservation.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.example.ejercicio08reservaciones.core.exceptions.CustomErrorRecord;
import org.example.ejercicio08reservaciones.features.reservation.dto.CreateReservacionDTO;
import org.example.ejercicio08reservaciones.features.reservation.dto.ReservacionDTO;
import org.example.ejercicio08reservaciones.features.reservation.dto.UpdateReservacionDTO;
import org.example.ejercicio08reservaciones.features.reservation.service.ReservacionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reservaciones")
@RequiredArgsConstructor
@SecurityRequirement(name = "basicAuth")
@Tag(name = "Reservacion", description = "Operaciones para la gestión de reservaciones")
public class ReservacionController {

    private final ReservacionService reservacionService;

    @Operation(
            summary = "Crear una nueva reservación",
            description = "Registra una nueva reservación a nombre del usuario autenticado. Accesible para ADMIN y USER."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Reservación creada correctamente",
                    content = @Content(schema = @Schema(implementation = ReservacionDTO.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos o reglas de negocio incumplidas (fechas, disponibilidad)",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content),
            @ApiResponse(responseCode = "404", description = "Usuario o cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class)))
    })
    @PostMapping
    public ResponseEntity<ReservacionDTO> createReservacion(@Valid @RequestBody CreateReservacionDTO dto, Authentication authentication) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(reservacionService.createReservacion(dto, authentication.getName()));
    }

    @Operation(
            summary = "Listar todas las reservaciones",
            description = "Devuelve la lista completa de reservaciones del sistema. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista de reservaciones obtenida correctamente"),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @GetMapping
    public ResponseEntity<List<ReservacionDTO>> findAllReservaciones() {
        return ResponseEntity.ok(reservacionService.readAllReservaciones());
    }

    @Operation(
            summary = "Obtener una reservación por su ID",
            description = "Devuelve los datos de una reservación específica. Accesible para ADMIN y USER (el USER solo sobre sus propias reservaciones)."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Reservación encontrada",
                    content = @Content(schema = @Schema(implementation = ReservacionDTO.class))),
            @ApiResponse(responseCode = "404", description = "Reservación no encontrada",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<ReservacionDTO> findReservacion(
            @Parameter(description = "ID de la reservación", example = "1") @PathVariable Long id,
            Authentication authentication) {
        return ResponseEntity.ok(reservacionService.readById(id, authentication.getName()));
    }

    @Operation(
            summary = "Listar reservaciones de un usuario",
            description = "Devuelve todas las reservaciones asociadas a un usuario. Accesible para ADMIN y USER."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista de reservaciones del usuario obtenida correctamente"),
            @ApiResponse(responseCode = "404", description = "Usuario no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @GetMapping("/usuario/{idUsuario}")
    public ResponseEntity<List<ReservacionDTO>> findReservacionesByUsuario(
            @Parameter(description = "ID del usuario", example = "1") @PathVariable Long idUsuario,
            Authentication authentication) {
        return ResponseEntity.ok(reservacionService.readByUsuario(idUsuario, authentication.getName()));
    }

    @Operation(
            summary = "Listar reservaciones de un cuarto",
            description = "Devuelve todas las reservaciones asociadas a una habitación. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista de reservaciones del cuarto obtenida correctamente"),
            @ApiResponse(responseCode = "404", description = "Cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @GetMapping("/cuarto/{idCuarto}")
    public ResponseEntity<List<ReservacionDTO>> findReservacionesByCuarto(
            @Parameter(description = "ID del cuarto", example = "1") @PathVariable Long idCuarto) {
        return ResponseEntity.ok(reservacionService.readByCuarto(idCuarto));
    }

    @Operation(
            summary = "Actualizar una reservación",
            description = "Modifica las fechas de una reservación existente. Accesible para ADMIN y USER (el USER solo sobre sus propias reservaciones)."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Reservación actualizada correctamente",
                    content = @Content(schema = @Schema(implementation = ReservacionDTO.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos o reglas de negocio incumplidas",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "404", description = "Reservación no encontrada",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<ReservacionDTO> updateReservacion(
            @Parameter(description = "ID de la reservación a actualizar", example = "1") @PathVariable Long id,
            @Valid @RequestBody UpdateReservacionDTO dto, Authentication authentication) {
        return ResponseEntity.ok(reservacionService.updateReservacion(id, dto, authentication.getName()));
    }

    @Operation(
            summary = "Cancelar una reservación",
            description = "Cambia el estado de una reservación a 'cancelada'. Accesible para ADMIN y USER (el USER solo sobre sus propias reservaciones)."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Reservación cancelada correctamente",
                    content = @Content(schema = @Schema(implementation = ReservacionDTO.class))),
            @ApiResponse(responseCode = "400", description = "La reservación no puede cancelarse en su estado actual",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "404", description = "Reservación no encontrada",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<ReservacionDTO> cancelarReservacion(
            @Parameter(description = "ID de la reservación a cancelar", example = "1") @PathVariable Long id,
            Authentication authentication) {
        return ResponseEntity.ok(reservacionService.cancelarReservacion(id, authentication.getName()));
    }

    @Operation(
            summary = "Eliminar una reservación",
            description = "Elimina permanentemente una reservación del sistema. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Reservación eliminada correctamente", content = @Content),
            @ApiResponse(responseCode = "404", description = "Reservación no encontrada",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReservacion(
            @Parameter(description = "ID de la reservación a eliminar", example = "1") @PathVariable Long id) {
        reservacionService.deleteReservacion(id);
        return ResponseEntity.noContent().build();
    }
}
