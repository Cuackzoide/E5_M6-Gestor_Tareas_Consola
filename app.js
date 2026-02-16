const yargs = require('yargs');
const chalk = require('chalk');

yargs.command({
    command: 'crear',
    describe: 'Crear una nueva tarea',
    builder: {
        titulo: {
            describe: 'El titulo de la tarea',
            demandOption: true,
            type: 'string'
        }
    },
    handler: (argv) => {
        try {
            console.log(chalk.green('Tarea creada exitosamente'), argv.titulo);
        } catch (error) {
            console.log(chalk.red('Ha ocurrido un error inesperado'), error);
        }
    }
});

yargs.parse();
