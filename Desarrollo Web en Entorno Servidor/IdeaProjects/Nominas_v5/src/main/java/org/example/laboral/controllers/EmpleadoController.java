package org.example.laboral.controllers;

import org.example.laboral.exceptions.DatosNoCorrectosException;
import org.example.laboral.models.Empleado;
import org.example.laboral.service.EmpleadoService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@Controller
@RequestMapping("/empleados")
public class EmpleadoController {

    private final EmpleadoService servicio;

    public EmpleadoController(EmpleadoService servicio) {
        this.servicio = servicio;
    }

    @GetMapping({"", "/mostrar"})
    public String mostrarEmpleados(Model model) {
        List<Empleado> listaEmpleados = servicio.obtenerTodos();
        model.addAttribute("empleados", listaEmpleados);
        return "mostrar_empleados";
    }

    // GET /empleados/formBuscar -> abre form_buscar.jsp
    @GetMapping("/formBuscar")
    public String mostrarFormularioBusqueda() {
        return "form_buscar";
    }

    // GET /empleados/formSalario -> abre form_salario.jsp
    @GetMapping("/formSalario")
    public String mostrarFormularioSalario() {
        return "form_salario";
    }

    @GetMapping("/buscar")
    public String buscarEmpleado(@RequestParam(value = "criterio", required = false) String criterio, Model model) {
        List<Empleado> todos = servicio.obtenerTodos();
        List<Empleado> resultados = new ArrayList<>();

        if (criterio != null && !criterio.trim().isEmpty()) {
            String busqueda = criterio.toLowerCase().trim();
            for (Empleado emp : todos) {
                if (emp.getDni().toLowerCase().contains(busqueda) ||
                        emp.getNombre().toLowerCase().contains(busqueda) ||
                        String.valueOf(emp.getSexo()).toLowerCase().contains(busqueda) ||
                        String.valueOf(emp.getCategoria()).contains(busqueda) ||
                        String.valueOf(emp.getAnyosTrabajados()).contains(busqueda)) {
                    resultados.add(emp);
                }
            }
        }
        model.addAttribute("empleados", resultados);
        model.addAttribute("criterio", criterio);
        return "resultado_busqueda";
    }

    @GetMapping("/editar")
    public String mostrarFormularioEdicion(@RequestParam("dni") String dni, Model model) {
        Empleado emp = servicio.obtenerPorDni(dni);
        if (emp != null) {
            model.addAttribute("empleado", emp);
            return "form_modificar";
        } else {
            model.addAttribute("mensajeError", "Empleado no encontrado.");
            return "error";
        }
    }

    @PostMapping("/modificar")
    public String modificarEmpleado(
            @RequestParam("dni") String dni,
            @RequestParam("nombre") String nombre,
            @RequestParam("sexo") Character sexo,
            @RequestParam("categoria") int categoria,
            @RequestParam("anyos") int anyos) throws DatosNoCorrectosException {

        Empleado emp = new Empleado(sexo, dni, nombre, categoria, anyos);
        servicio.altaEmpleado(emp);

        return "redirect:/empleados/mostrar";
    }

    @PostMapping("/consultarSalario")
    public String consultarSalario(@RequestParam("dni") String dni, Model model) {
        int salario = servicio.obtenerSalarioPorDni(dni);

        if (salario == -1) {
            model.addAttribute("mensajeError", "No se ha encontrado ningún empleado con el DNI: " + dni);
            return "error";
        } else {
            model.addAttribute("dniBuscado", dni);
            model.addAttribute("salarioEncontrado", salario);
            return "mostrar_salario";
        }
    }

    @ExceptionHandler(Exception.class)
    public String manejarError(Exception e, Model model) {
        model.addAttribute("mensajeError", "Error procesando la petición: " + e.getMessage());
        return "error";
    }
}