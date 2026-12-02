<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Gestión de Nóminas</title>
    <link rel="stylesheet" type="text/css" href="${pageContext.request.contextPath}/css/styles.css">
</head>
<body>
<div class="container">
    <h1>Sistema de Gestión de Empleados</h1>

    <c:if test="${not empty mensajeInfo}">
        <div class="msg-info">${mensajeInfo}</div>
    </c:if>

    <p>Seleccione una operación del menú:</p>

    <ul class="menu">
        <li><a href="${pageContext.request.contextPath}/empleados/mostrar">1. Mostrar todos los empleados</a></li>
        <li><a href="${pageContext.request.contextPath}/empleados/formSalario">2. Mostrar salario de un empleado</a>
        </li>
        <li><a href="${pageContext.request.contextPath}/empleados/formBuscar">3. Buscar / Modificar empleado</a></li>
    </ul>
</div>
</body>
</html>