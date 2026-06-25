package org.example.ejercicio08reservaciones.features.room.controller;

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
import org.example.ejercicio08reservaciones.features.room.dto.CreateCuartoDTO;
import org.example.ejercicio08reservaciones.features.room.dto.CuartoDTO;
import org.example.ejercicio08reservaciones.features.room.dto.UpdateCuartoDTO;
import org.example.ejercicio08reservaciones.features.room.dto.UpdateDisponibilidad;
import org.example.ejercicio08reservaciones.features.room.service.CuartoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cuartos")
@RequiredArgsConstructor
@SecurityRequirement(name = "basicAuth")
@Tag(name = "Cuarto", description = "Operaciones para la gestión de habitaciones/cuartos del hotel")
public class CuartoController {
    private final CuartoService cuartoService;

    @Operation(
            summary = "Crear un nuevo cuarto",
            description = "Registra una nueva habitación en el sistema. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Cuarto creado correctamente",
                    content = @Content(schema = @Schema(implementation = CuartoDTO.class))),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @PostMapping
    public ResponseEntity<CuartoDTO> createCuarto(@Valid @RequestBody CreateCuartoDTO dto) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(cuartoService.createCuarto(dto));
    }

    @Operation(
            summary = "Listar todos los cuartos",
            description = "Devuelve la lista completa de habitaciones registradas. Accesible para ADMIN y USER."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista de cuartos obtenida correctamente"),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @GetMapping
    public ResponseEntity<List<CuartoDTO>> findAllCuartos() {
        return ResponseEntity.ok(cuartoService.readAllCuartos());
    }

    @Operation(
            summary = "Listar cuartos disponibles",
            description = "Devuelve únicamente las habitaciones marcadas como disponibles. Accesible para ADMIN y USER."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Lista de cuartos disponibles obtenida correctamente"),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @GetMapping("/disponibles")
    public ResponseEntity<List<CuartoDTO>> findCuartosDisponibles() {
        return ResponseEntity.ok(cuartoService.readCuartosDisponibles());
    }

    @Operation(
            summary = "Obtener un cuarto por su ID",
            description = "Devuelve los datos de una habitación específica. Accesible para ADMIN y USER."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Cuarto encontrado",
                    content = @Content(schema = @Schema(implementation = CuartoDTO.class))),
            @ApiResponse(responseCode = "404", description = "Cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<CuartoDTO> findCuarto(
            @Parameter(description = "ID del cuarto a consultar", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(cuartoService.readById(id));
    }

    @Operation(
            summary = "Actualizar un cuarto",
            description = "Actualiza todos los datos de una habitación existente. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Cuarto actualizado correctamente",
                    content = @Content(schema = @Schema(implementation = CuartoDTO.class))),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "404", description = "Cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<CuartoDTO> updateCuarto(
            @Parameter(description = "ID del cuarto a actualizar", example = "1") @PathVariable Long id,
            @Valid @RequestBody UpdateCuartoDTO dto) {
        return ResponseEntity.ok(cuartoService.updateCuarto(id, dto));
    }

    @Operation(
            summary = "Actualizar la disponibilidad de un cuarto",
            description = "Modifica únicamente el estado de disponibilidad (true/false) de una habitación. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Disponibilidad actualizada correctamente",
                    content = @Content(schema = @Schema(implementation = CuartoDTO.class))),
            @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "404", description = "Cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @PatchMapping("/{id}/disponibilidad")
    public ResponseEntity<CuartoDTO> updateCuartoDisponibilidad(
            @Parameter(description = "ID del cuarto", example = "1") @PathVariable Long id,
            @Valid @RequestBody UpdateDisponibilidad dto) {
        return  ResponseEntity.ok(cuartoService.updateDisponibilidad(id, dto));
    }

    @Operation(
            summary = "Eliminar un cuarto",
            description = "Elimina permanentemente una habitación del sistema. Solo accesible para usuarios con rol ADMIN."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Cuarto eliminado correctamente", content = @Content),
            @ApiResponse(responseCode = "404", description = "Cuarto no encontrado",
                    content = @Content(schema = @Schema(implementation = CustomErrorRecord.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "403", description = "Sin permisos (se requiere rol ADMIN)", content = @Content)
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCuarto(
            @Parameter(description = "ID del cuarto a eliminar", example = "1") @PathVariable Long id) {
        cuartoService.deleteCuarto(id);
        return ResponseEntity.noContent().build();
    }

}
