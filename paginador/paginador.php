<?php
require_once __DIR__ . '/conexion.php';
header('Content-Type: application/json; charset=utf-8');

$porPagina = 5;
$pagina = filter_input(INPUT_GET, 'pagina', FILTER_VALIDATE_INT);
$pagina = ($pagina && $pagina > 0) ? $pagina : 1;

try {
    $total = (int)$conexion->query('SELECT COUNT(*) FROM empleado')->fetchColumn();
    $totalPaginas = max(1, (int)ceil($total / $porPagina));
    $pagina = min($pagina, $totalPaginas);
    $inicio = ($pagina - 1) * $porPagina;

    $consulta = $conexion->prepare(
        'SELECT id, nombre, cargo, correo, telefono FROM empleado ORDER BY id ASC LIMIT :inicio, :cantidad'
    );
    $consulta->bindValue(':inicio', $inicio, PDO::PARAM_INT);
    $consulta->bindValue(':cantidad', $porPagina, PDO::PARAM_INT);
    $consulta->execute();

    echo json_encode([
        'datos' => $consulta->fetchAll(),
        'pagina' => $pagina,
        'porPagina' => $porPagina,
        'total' => $total,
        'totalPaginas' => $totalPaginas
    ], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo consultar la lista de empleados.']);
}
