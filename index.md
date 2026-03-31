<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/assets/css/style.css">
    <title>Document</title>
</head>
<body>
    <h2>Calculo de média</h2>
    <p>Calcular a média de duas notas</p>
    <form action="">
        <label for="nota1">Escolha sua 1° nota</label>
        <input type="number" name="nota 1" id="primeiranota" min="1" max="10">
        <label for="nota2">Escolha sua 2° nota</label>
        <input type="number" name="nota  2" id="segundanota" min="1" max="10">
        <label for="media">Média</label>
        <input type="number" id="media" disabled>
        <label for="resultado">Resultado</label>
        <input type="text" id="resultado" disabled>
        <button type="submit">Calcular</button>
        <button type="reset">Limpar</button>
        <script src="/assets/js/index.js"></script>
    </form>
</body>
</html>