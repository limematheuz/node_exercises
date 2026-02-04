import os from 'node:os'
import ms from 'ms'

console.log('Info del Sistema Operativo: ')

console.log('Tipo: ', os.type())
console.log('Plataforma: ', os.platform())
console.log('Arquitectura: ', os.arch())
console.log('Version: ', os.release())

console.log('Memoria Total: ', ms(os.totalmem() * 1000, {long:  true}))
console.log('Memoria Libre: ', ms(os.freemem() * 1000, {long:  true}))

console.log('Tiempo de actividad: ', ms(os.uptime() * 1000, {long:  true}))
console.log('CPUs: ', os.cpus().map(cpu => cpu.model))
// console.log('CPUS: ', os.cpus())