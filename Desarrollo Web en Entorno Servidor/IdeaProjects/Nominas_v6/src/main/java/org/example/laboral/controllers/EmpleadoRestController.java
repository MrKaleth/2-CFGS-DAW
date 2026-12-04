package org.example.laboral.controllers;

import org.example.laboral.models.Empleado;
import org.example.laboral.service.EmpleadoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/empleados")
public class EmpleadoRestController {

    private final EmpleadoService empleadoService;

    public EmpleadoRestController(EmpleadoService empleadoService) {
        this.empleadoService = empleadoService;
    }

    // DTO para devolver el JSON del salario limpiamente
    public record SalarioResponse(String dni, int salario) {
    }

    // GET http://localhost:8080/api/empleados
    @GetMapping
    public ResponseEntity<List<Empleado>> listarTodos() {
        return ResponseEntity.ok(empleadoService.obtenerTodos());
    }

    // GET http://localhost:8080/api/empleados/{dni}
    @GetMapping("/{dni}")
    public ResponseEntity<Empleado> obtenerPorDni(@PathVariable String dni) {
        Empleado empleado = empleadoService.obtenerPorDni(dni);
        if (empleado == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(empleado);
    }

    // GET http://localhost:8080/api/empleados/{dni}/salario
    @GetMapping("/{dni}/salario")
    public ResponseEntity<SalarioResponse> consultarSalario(@PathVariable String dni) {
        int salario = empleadoService.obtenerSalarioPorDni(dni);
        if (salario < 0) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(new SalarioResponse(dni, salario));
    }

    // POST http://localhost:8080/api/empleados
    @PostMapping
    public ResponseEntity<Empleado> guardarEmpleado(@RequestBody Empleado empleado) {
        empleadoService.altaEmpleado(empleado);
        return ResponseEntity.status(HttpStatus.CREATED).body(empleado);
    }

    // PUT http://localhost:8080/api/empleados/{dni}
    @PutMapping("/{dni}")
    public ResponseEntity<Empleado> actualizarEmpleado(@PathVariable String dni, @RequestBody Empleado empleado) {
        if (empleadoService.obtenerPorDni(dni) == null) {
            return ResponseEntity.notFound().build();
        }
        empleado.setDni(dni);
        empleadoService.altaEmpleado(empleado);
        return ResponseEntity.ok(empleado);
    }
}