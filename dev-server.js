const { spawn } = require('child_process');

console.log('🚀 Heroes API - Iniciando servidor de desarrollo...');
console.log('📋 Swagger UI se abrirá automáticamente');
console.log('');

// Función para abrir el navegador
function openSwaggerUI() {
  console.log('🌐 Abriendo Swagger UI en el navegador...');
  console.log('🔗 URL: http://localhost:3000/api/docs');
  console.log('');

  try {
    const open = require('open');
    open('http://localhost:3000/api/docs').catch(() => {
      console.log('⚠️  Abre manualmente: http://localhost:3000/api/docs');
    });
  } catch (error) {
    console.log('⚠️  Abre manualmente: http://localhost:3000/api/docs');
  }
}

// Ejecutar directamente sin verificar procesos
console.log('🚀 Iniciando servidor NestJS...');
console.log('');

const server = spawn('npm', ['run', 'start:dev'], {
  stdio: 'inherit',
  detached: false,
  shell: true,
});

server.on('error', (error) => {
  console.error('❌ Error al iniciar el servidor:', error.message);
  process.exit(1);
});

// Abrir Swagger UI después de 4 segundos
setTimeout(openSwaggerUI, 4000);
